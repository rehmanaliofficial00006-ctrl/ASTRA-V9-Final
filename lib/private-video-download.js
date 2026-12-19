'use strict'
// Public name search and single-video downloads for owner DMs.
const fs = require('node:fs')
const fsp = require('node:fs/promises')
const os = require('node:os')
const path = require('node:path')
const { spawn } = require('node:child_process')

const MAX_MB = Math.max(20, Math.min(1500, Number(process.env.VIDEO_MAX_MB) || 600))
const MAX_BYTES = MAX_MB * 1_000_000
const MAX_HEIGHT = Math.max(240, Math.min(2160, Number(process.env.VIDEO_MAX_HEIGHT) || 480))
const MAX_MS = 1800000
const INLINE_MAX_BYTES = 64 * 1024 * 1024
const MAX_CATALOG_SIZE = 1024 * 1024
const MAX_ENTRIES = 200
const ROOT = path.resolve(__dirname, '..')
const SITES = Object.freeze({ xv:'xvideos.com', ph:'pornhub.com', xn:'xnxx.com', rtd:'redtube.com' })
let busy = false

function parseLink(site, raw) {
  const domain = SITES[site]
  if (!domain || typeof raw !== 'string' || raw.length > 2048 || /\s/.test(raw.trim())) return null
  let u
  try { u = new URL(raw.trim()) } catch { return null }
  if (u.protocol !== 'https:' || u.username || u.password || u.port || ![domain,'www.'+domain,'m.'+domain].includes(u.hostname)) return null
  if (site === 'xn') {
    if (!/^\/video-[a-z0-9]+(?:\/[a-z0-9_%.~-]+)?\/?$/i.test(u.pathname)) return null
    u.search = ''
  } else if (site === 'rtd') {
    if (!/^\/[1-9][0-9]{0,15}\/?$/.test(u.pathname)) return null
    u.search = ''
  } else if (site === 'xv') {
    if (!/^\/video(?:\.[a-z0-9]+|[0-9]+)(?:\/[a-z0-9_%.~-]+)?\/?$/i.test(u.pathname)) return null
    u.search = ''
  } else {
    if (u.pathname !== '/view_video.php') return null
    const key = u.searchParams.get('viewkey')
    if (!key || !/^[a-zA-Z0-9_-]{6,80}$/.test(key) || u.searchParams.getAll('viewkey').length !== 1) return null
    u.search = ''
    u.searchParams.set('viewkey',key)
  }
  u.hash = ''
  return u.toString()
}
function binary() {
  const configured = String(process.env.YTDLP_PATH || process.env.YTDLP_BIN || '').trim()
  if (configured) return configured
  const local = path.join(ROOT,'bin',process.platform === 'win32' ? 'yt-dlp.exe' : 'yt-dlp')
  if (fs.existsSync(local)) return local
  return 'yt-dlp'
}
let ffmpegOk=null
function hasFfmpeg() {
  if (ffmpegOk===null) {
    try { ffmpegOk=require('node:child_process').spawnSync(process.env.FFMPEG_PATH||'ffmpeg',['-version'],{stdio:'ignore'}).status===0 } catch { ffmpegOk=false }
  }
  return ffmpegOk
}
function buildArgs(url,dir) {
  const cookies=String(process.env.YTDLP_COOKIES||'').trim()
  const proxy=String(process.env.YTDLP_PROXY||'').trim()
  const args=[
    '--ignore-config', ...(cookies&&fs.existsSync(cookies)?['--cookies',cookies]:['--no-cookies']),
    '--no-cookies-from-browser', '--no-cache-dir',
    '--no-playlist', '--no-warnings', '--no-progress', '--no-mtime',
    '--max-downloads','1','--max-filesize',String(MAX_BYTES),'--socket-timeout','20',
    '--retries','3','--fragment-retries','3','--no-part',
    // mp4 progressive first, then HLS/DASH fallbacks (xv/ph often only serve HLS)
    '--format',`b[height<=${MAX_HEIGHT}][ext=mp4][vcodec!=none][acodec!=none]/bv*[height<=${MAX_HEIGHT}][ext=mp4]+ba[ext=m4a]/bv*[height<=${MAX_HEIGHT}]+ba/b[height<=${MAX_HEIGHT}]/best[ext=mp4][vcodec!=none][acodec!=none]/b`,
  ]
  if (proxy) args.push('--proxy',proxy)
  if (hasFfmpeg()) args.push('--merge-output-format','mp4','--remux-video','mp4')
  args.push('--output',path.join(dir,'media.%(ext)s'),'--',url)
  return args
}
function childEnv(dir) {
  // Never inherit bot API keys, cookies, account credentials or proxy settings.
  const result = { HOME:dir, USERPROFILE:dir, TMPDIR:dir, TMP:dir, TEMP:dir, PYTHONNOUSERSITE:'1' }
  for (const k of ['PATH','Path','SYSTEMROOT','SystemRoot','WINDIR','LANG','LC_ALL','SSL_CERT_FILE','SSL_CERT_DIR']) {
    if (process.env[k]) result[k] = process.env[k]
  }
  return result
}
async function runDownload(url,dir) {
  return new Promise((resolve,reject) => {
    const child = spawn(binary(),buildArgs(url,dir),{cwd:dir,env:childEnv(dir),shell:false,stdio:['ignore','ignore','pipe'],windowsHide:true})
    let fault = null, errTail = ''
    child.stderr?.on('data',d=>{ errTail=(errTail+d).slice(-800) })
    const stop = reason => {
      if (!fault) fault = new Error(reason)
      child.kill('SIGKILL')
    }
    const timer = setTimeout(()=>stop('timeout'),MAX_MS)
    const watcher = setInterval(() => {
      try {
        let bytes=0
        for (const f of fs.readdirSync(dir)) {
          const info = fs.lstatSync(path.join(dir,f))
          if (info.isFile()) bytes += info.size
        }
        if (bytes > MAX_BYTES * 2.5) stop('size')
      } catch {}
    },250)
    function cleanup() { clearTimeout(timer);clearInterval(watcher) }
    child.once('error',e=>{cleanup();reject(new Error(e.code==='ENOENT'?'missing':'download'))})
    child.once('close',code=>{cleanup();if(fault)reject(fault);else if(code!==0 && code!==101){const e=new Error('download');e.detail=errTail.trim();reject(e)}else resolve()})
  })
}
async function getMedia(url, runner=runDownload) {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(),'astra-private-video-'))
  const cleanup = () => fsp.rm(dir,{recursive:true,force:true})
  try {
    await runner(url,dir)
    const found = (await fsp.readdir(dir)).find(f=>/^media\.(mp4|m4v|mov)$/i.test(f))
    if (!found) throw new Error('format')
    const file = path.join(dir,found)
    const st = await fsp.lstat(file)
    if (!st.isFile() || st.isSymbolicLink() || st.size < 12) throw new Error('empty')
    if (st.size > MAX_BYTES) throw new Error('size')
    const fd = await fsp.open(file,'r')
    try {
      const header = Buffer.alloc(12)
      const read = await fd.read(header,0,header.length,0)
      if (read.bytesRead !== 12 || header.subarray(4,8).toString() !== 'ftyp') throw new Error('format')
    } finally { await fd.close() }
    return {file,size:st.size,cleanup}
  } catch(e) {
    await cleanup()
    throw e
  }
}

// This catalog contains only links explicitly added by the adult owner.
// It does not query or scrape external adult sites.
function catalogPath() {
  const root = String(process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || ROOT).trim()
  return path.join(path.resolve(root),'.astra-private','video-catalog.json')
}
function normalized(value) {
  return String(value || '').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase()
}
function readCatalog(filename=catalogPath()) {
  try {
    const stat=fs.lstatSync(filename)
    if (!stat.isFile() || stat.isSymbolicLink() || stat.size>MAX_CATALOG_SIZE) throw new Error('catalog')
    const data=JSON.parse(fs.readFileSync(filename,'utf8'))
    if (!data || !Number.isSafeInteger(data.next) || data.next<1 || !Array.isArray(data.items) || data.items.length>MAX_ENTRIES) throw new Error('catalog')
    const ids = new Set()
    for(const row of data.items) {
      if (!row || !Number.isSafeInteger(row.id) || row.id<1 || row.id>=data.next || ids.has(row.id) ||
        !Object.hasOwn(SITES,row.site) || typeof row.title!=='string' || !row.title.trim() ||
        row.title.length>100 || /[\r\n\x00-\x1f]/.test(row.title) ||
        parseLink(row.site,row.url)!==row.url) throw new Error('catalog')
      ids.add(row.id)
    }
    return data
  } catch(e) { if(e.code==='ENOENT')return {next:1,items:[]};throw new Error('catalog') }
}
function writeCatalog(data, filename=catalogPath()) {
  const dir=path.dirname(filename)
  fs.mkdirSync(dir,{recursive:true,mode:0o700})
  const tmp=filename+'.'+require('node:crypto').randomUUID()+'.tmp'
  const body=JSON.stringify(data,null,2)+'\n'
  if(Buffer.byteLength(body)>MAX_CATALOG_SIZE)throw new Error('catalog')
  try { fs.writeFileSync(tmp,body,{mode:0o600,flag:'wx'});fs.renameSync(tmp,filename) }
  finally { try { fs.rmSync(tmp,{force:true}) } catch {} }
}
function searchCatalog(data,site,query) {
  const words=normalized(query).split(' ').filter(Boolean)
  return data.items.filter(row=>row.site===site && words.every(w=>normalized(row.title).includes(w))).slice(0,10)
}
function catalogAction(site,raw,filename=catalogPath()) {
  const text=String(raw||'').trim()
  const add=text.match(/^add\s+(.+)$/i)
  if(add) {
    const at=add[1].lastIndexOf('|')
    const title=at<0?'':add[1].slice(0,at).trim()
    const url=at<0?null:parseLink(site,add[1].slice(at+1).trim())
    if(!title || title.length>100 || /[\r\n\x00-\x1f]/.test(title) || !url) return {message:'Istemal: add <title>|<authorized direct video link>'}
    const data=readCatalog(filename)
    const old=data.items.find(r=>r.site===site && r.url===url)
    if(old){old.title=title;writeCatalog(data,filename);return {message:'✅ Saved title updated. ID: '+old.id}}
    if(data.items.length>=MAX_ENTRIES) return {message:'❌ Catalog full (200 entries). Delete outdated links first.'}
    const id=data.next++
    data.items.push({id,site,title,url})
    writeCatalog(data,filename)
    return {message:'✅ Authorized link saved. ID: '+id}
  }
  const pick=text.match(/^(?:pick|get)\s+([1-9][0-9]{0,8})$/i)
  if(pick) {
    const row=readCatalog(filename).items.find(r=>r.site===site && r.id===Number(pick[1]))
    return row?{url:row.url}:{message:'❌ Saved video ID not found for this command.'}
  }
  const remove=text.match(/^remove\s+([1-9][0-9]{0,8})$/i)
  if(remove) {
    const data=readCatalog(filename),i=data.items.findIndex(r=>r.site===site&&r.id===Number(remove[1]))
    if(i<0)return {message:'❌ Saved video ID not found for this command.'}
    data.items.splice(i,1)
    writeCatalog(data,filename)
    return {message:'✅ Link removed from your private catalog.'}
  }
  const query=text.replace(/^search(?:\s+|$)/i,'').trim()
  if(query.length>100 || /^https?:/i.test(text) || /^add(?:\s|$)|^pick(?:\s|$)|^get(?:\s|$)|^remove(?:\s|$)/i.test(text)) return {message:'❌ Valid direct video link, title, or saved ID required.'}
  const matches=searchCatalog(readCatalog(filename),site,query)
  return {matches}
}
async function searchVideo(site,query,fetchPage) {
  const page=new URL('https://www.'+SITES[site])
  if(site==='xn') {
    if(query==='.' || query==='..')return null
    page.pathname='/search/'+encodeURIComponent(query).replace(/%20/g,'+')
  } else {
    if(site==='ph')page.pathname='/video/search'
    page.searchParams.set(site==='xv'?'k':'search',query)
  }
  const response=await fetchPage(page,{
    redirect:'follow',signal:AbortSignal.timeout(20000),
    headers:{accept:'text/html,application/xhtml+xml','accept-language':'en-US,en;q=0.8',
      'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
      ...(site==='ph'?{cookie:'accessAgeDisclaimerPH=1; age_verified=1'}:{})}
  })
  if(!response.ok || !response.body)throw new Error('search '+response.status)
  const chunks=[]
  let size=0
  for await (const chunk of response.body) {
    size+=chunk.length
    if(size>5*1024*1024)throw new Error('search')
    chunks.push(chunk)
  }
  const $=require('cheerio').load(Buffer.concat(chunks).toString('utf8'))
  const cards={
    xv:'.thumb-block, [id^="video_"]',
    ph:'#videoSearchResult, li.pcVideoListItem, .videoBox',
    xn:'.thumb-block, .thumb-block-inside, .mozaique',
    rtd:'#video_list, .video_list, .video-item, .video_link_container, .js_video_preview'
  }[site]
  const results=$(cards)
  const links=results.length?results.filter('a[href]').add(results.find('a[href]')):$('main a[href]')
  for(const el of links) {
    let href
    try { href=new URL($(el).attr('href'),page).href } catch { continue }
    const link=parseLink(site,href)
    if(link)return link
  }
  return null
}
function usage(site,prefix) {
  const c=(prefix||'.')+site
  return ['*Private video*','• '+c+' <name> — first public result','• '+c+' <authorized direct link>','• '+c+' add <title>|<authorized direct link>','• '+c+' search <title>','• '+c+' pick <ID>','• '+c+' remove <ID>'].join('\n')
}
function make(site, aliases, getVideo=getMedia, fetchPage=globalThis.fetch) {
  return {
    name:site,command:[site,...aliases],category:'downloader',owner:true,private:true,plain:true,
    desc:'Download first result by name or direct link in owner DM',
    usage:'.'+site+' <name|direct-video-link|pick ID>',
    async run(ctx) {
      if (ctx.isOwner !== true || ctx.isGroup !== false || !/@(?:s\.whatsapp\.net|lid)$/.test(String(ctx.from))) return ctx.reply('🔒 Sirf owner ki private chat mein available hai.')
      if (process.env.ADULT_DOWNLOADS_ENABLED !== '1') return ctx.reply('🔒 Private video downloads disabled. Adult owner sirf apni authorized, consensual, publicly accessible videos ke liye ADULT_DOWNLOADS_ENABLED=1 set kar sakta hai.')
      const text=String(ctx.text || (ctx.args||[]).join(' ')).trim()
      if(!text) return ctx.reply(usage(site,ctx.prefix))
      let url=parseLink(site,text)
      const byName=!url && !/^(?:add|pick|get|remove|search)(?:\s|$)/i.test(text)
      if(byName && (text.length>150 || /:\/\/|^\/|[\x00-\x1f]/.test(text))) {
        return ctx.reply('❌ Video ka naam (max 150 characters) ya isi site ka valid HTTPS link dein.')
      }
      if(!url && !byName) {
        try {
          const result=catalogAction(site,text)
          if(result.message)return ctx.reply(result.message)
          if(result.matches) {
            const c=(ctx.prefix||'.')+site
            if(!result.matches.length)return ctx.reply('Koi saved title match nahi hua. Pehle '+c+' add <title>|<authorized direct link> use karein.')
            return ctx.reply(['*Private catalog matches*',...result.matches.map(r=>r.id+'. '+r.title),'','Download: '+c+' pick <ID>'].join('\n'))
          }
          url=result.url
        } catch {return ctx.reply('❌ Private catalog read/write nahi ho saka.')}
      }
      if (busy) return ctx.reply('⏳ Ek download chal raha hai. Baad mein koshish karein.')
      busy=true
      let media
      try {
        if(byName) {
          try { url=await searchVideo(site,text,fetchPage) }
          catch(e) {
            if(e.message==='search 403')return ctx.reply('❌ Website access blocked (HTTP 403).')
            if(e.message==='search 429')return ctx.reply('⏳ Website rate limit (HTTP 429). Baad mein try karein.')
            return ctx.reply('❌ Website search fail hui. Network ya site access check karein.')
          }
          if(!url)return ctx.reply('❌ Koi valid video result nahi mila. Doosra naam ya direct link try karein.')
        }
        media=await getVideo(url)
        const payload=media.size>INLINE_MAX_BYTES?
          {document:{url:media.file},mimetype:'video/mp4',fileName:'video.mp4'}:
          {video:{url:media.file},mimetype:'video/mp4'}
        // Let Baileys stream the local file. The file survives until upload finishes.
        await ctx.sock.sendMessage(ctx.from,payload,{quoted:ctx.msg})
      } catch(e) {
        if (e?.detail) console.error('[private-video] yt-dlp:',e.detail)
        const d = String(e?.detail||'')
        const why = /HTTP Error 403|Forbidden/i.test(d) ? 'Site ne server IP block kiya (403). YTDLP_PROXY ya YTDLP_COOKIES set karein.' :
          /HTTP Error 429/i.test(d) ? 'Rate limit (429). Thori der baad try karein.' :
          /ffmpeg|ffprobe/i.test(d) ? 'ffmpeg install nahi hai (HLS video ke liye zaroori).' :
          /Unsupported URL/i.test(d) ? 'Link yt-dlp support nahi karta.' :
          /not found|404|removed|deleted|unavailable/i.test(d) ? 'Video removed/unavailable hai.' :
          /sign in|login|age/i.test(d) ? 'Site login/age-check maang rahi hai. YTDLP_COOKIES lagayen.' : ''
        const msg0 = why
        const msg = msg0 ? msg0 : e?.message === 'missing' ? 'yt-dlp install nahi hai.' :
          e?.message === 'timeout' ? 'Download timeout (30 minutes).' :
          e?.message === 'size' ? 'Video '+MAX_MB+' MB limit se bari hai. .env mein VIDEO_MAX_MB barha dein ya VIDEO_MAX_HEIGHT kam karein.' :
          e?.message === 'empty' ? 'Download khali file bani (site ne block kiya ho sakta hai).' :
          'Video download/upload nahi ho saki. Public access, format, hosting ya platform restrictions check karein.'
        await ctx.reply('❌ '+msg+(e?.message==='format'?' (mp4 file nahi bani)':''))
      } finally {
        try{await media?.cleanup?.()}finally{busy=false}
      }
    }
  }
}
module.exports={make,parseLink,buildArgs,childEnv,getMedia,MAX_BYTES,INLINE_MAX_BYTES,catalogPath,readCatalog,writeCatalog,searchCatalog,catalogAction}
