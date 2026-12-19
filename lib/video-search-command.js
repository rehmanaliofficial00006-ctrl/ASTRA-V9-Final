'use strict'
// Independent YouTube-only search methods. No adult-site search or fallback.
const api=require('./astra-providers')
const {getMedia,INLINE_MAX_BYTES}=require('./private-video-download')
const TTL=5*60*1000
const MAX_SESSIONS=50
const MAX_RESULTS=8
const sessions=new Map()
const running=new Set()
let activeDownloads=0
function clean(value,max=150) {
  return api.safeText(typeof value==='object'&&value!==null?(value.name||value.title||value.timestamp||''):value,max)
    .replace(/[\x00-\x1f\x7f]/g,' ').replace(/\s+/g,' ').trim()
}
function nonAdult(value) {
  const t=String(value||'').normalize('NFKC').toLowerCase()
  return !/\b(?:porn(?:hub|ography|ographic)?|xvideos|xhamster|xnxx|redtube|youporn|nsfw|xxx|onlyfans|hentai|x-rated|adult videos?|sex videos?)\b|(?:^|\s)18\+(?:\s|$)/i.test(t)
}
function videoId(row) {
  const raw=row.url||row.link||row.video_url||row.webpage_url||''
  const explicit=row.videoId||row.video_id||(typeof row.id==='string'?row.id:row.id?.videoId)||''
  let id=''
  if(raw) {
    // Explicitly reject URLs from unsupported sites, even when an ID is present.
    let u
    try{u=new URL(raw)}catch{return ''}
    if(u.protocol!=='https:'||u.username||u.password||u.port)return ''
    if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)) {
      if(u.pathname==='/watch')id=u.searchParams.get('v')||''
      else if(/^\/shorts\/[\w-]{11}\/?$/.test(u.pathname))id=u.pathname.split('/')[2]
    } else if(u.hostname==='youtu.be'&&/^\/[\w-]{11}\/?$/.test(u.pathname))id=u.pathname.split('/')[1]
    else return ''
    if(explicit&&id!==explicit)return ''
  }else id=explicit
  return typeof id==='string'&&/^[A-Za-z0-9_-]{11}$/.test(id)?id:''
}
function rowsFrom(raw,depth=0) {
  if(depth>4||!raw)return []
  if(Array.isArray(raw))return raw
  if(typeof raw!=='object')return []
  for(const k of ['videos','data','result','results','items']) {
    if(raw[k]){const a=rowsFrom(raw[k],depth+1);if(a.length)return a}
  }
  return []
}
function normalizeResults(raw) {
  const seen=new Set(),out=[]
  for(const r of rowsFrom(raw)) {
    if(!r||typeof r!=='object')continue
    const type=String(r.type||r.kind||'').toLowerCase()
    if(type&& !['video','youtube#video','youtube#searchresult','youtube','short','shorts'].includes(type))continue
    if(r.live===true||r.isLive===true||r.is_live===true||r.age_restricted===true||Number(r.age_limit)>=18)continue
    const id=videoId(r),title=clean(r.title||r.name,120)
    const duration=clean(r.timestamp||r.duration||r.length||'',40)
    if(!id||seen.has(id)||!title||!nonAdult(title)||/^(live|upcoming)$/i.test(duration))continue
    seen.add(id)
    out.push({id,title,channel:clean(r.author||r.channel||r.creator||r.channelTitle,80),duration,
      url:'https://www.youtube.com/watch?v='+id})
    if(out.length>=MAX_RESULTS)break
  }
  return out
}
async function apiSearch(query,fetchImpl) {
  return api.youtubeSearch(query,fetchImpl)
}
async function keylessSearch(query,searchImpl) {
  // Existing package; no stored API keys, no Neoxr fallback.
  const search=searchImpl||require('./ext/src/scraper/ytsearch-safe.js').ytSearchNative
  return search(query)
}
function sessionKey(mode,ctx) {return mode+':'+String(ctx.from)+'|'+String(ctx.sender||ctx.from)}
function saveSession(key,rows,now=Date.now()) {
  for(const [id,s] of sessions)if(s.expires<=now)sessions.delete(id)
  sessions.delete(key)
  sessions.set(key,{rows,expires:now+TTL})
  while(sessions.size>MAX_SESSIONS)sessions.delete(sessions.keys().next().value)
}
function loadSession(key,now=Date.now()) {
  const s=sessions.get(key)
  if(!s||s.expires<=now){sessions.delete(key);return null}
  return s
}
function make(mode,options={}) {
  const isApi=mode==='api',name=isApi?'vsearchapi':'vsearch'
  const source=isApi?'Neoxr API':'Keyless YouTube'
  const search=options.search||(isApi?apiSearch:keylessSearch)
  const getVideo=options.getVideo||getMedia
  return {
    name,command:[name],category:'search',owner:true,private:true,plain:true,
    ...(isApi?{apiKeyName:'NEOXR_API_KEY'}:{}),
    desc:source+' video search and private result selection (authorized, non-adult videos)',
    usage:'.'+name+' <name> OR .'+name+' pick <number>',
    example:'.'+name+' Python beginner tutorial',
    async run(ctx) {
      if(ctx.isOwner!==true||ctx.isGroup!==false||!/@(?:s\.whatsapp\.net|lid)$/.test(String(ctx.from)))return ctx.reply('🔒 Testing command sirf owner ki private chat mein available hai.')
      const p=ctx.prefix||'.',text=String(ctx.text||'').trim(),key=sessionKey(mode,ctx)
      if(!text)return ctx.reply('Istemal: '+p+name+' <video name>\nPick: '+p+name+' pick <number>\nSirf authorized non-adult YouTube videos.')
      const pick=text.match(/^(?:pick|dl)\s+([1-8])$/i)
      if(pick) {
        const s=loadSession(key),row=s?.rows[Number(pick[1])-1]
        if(!row)return ctx.reply('❌ Result select nahi hua. Pehle '+p+name+' <name> chalayein (results 5 minutes tak).')
        if(activeDownloads>=1||running.has(key))return ctx.reply('⏳ Download busy. Baad mein try karein.')
        running.add(key);activeDownloads++
        let media
        try{
          media=await getVideo(row.url)
          const payload=media.size>INLINE_MAX_BYTES?
            {document:{url:media.file},mimetype:'video/mp4',fileName:'video.mp4'}:
            {video:{url:media.file},mimetype:'video/mp4',caption:row.title}
          await ctx.sock.sendMessage(ctx.from,payload,{quoted:ctx.msg})
        }catch(e){
          const m=e?.message==='missing'?'yt-dlp install nahi hai.':
            e?.message==='size'?'Video 300 MB limit se zyada ya invalid hai.':
            'Video download/upload nahi ho saki. Public access, allowed format aur hosting limits check karein.'
          await ctx.reply('❌ '+m)
        }finally{try{await media?.cleanup?.()}finally{activeDownloads--;running.delete(key)}}
        return
      }
      if(/^\s*(?:pick|dl)(?:\s|$)/i.test(text))return ctx.reply('Istemal: '+p+name+' pick 1')
      if(text.length>150||!nonAdult(text)||/https?:\/\//i.test(text))return ctx.reply('❌ Non-adult video ka naam (max 150 characters) daalein.')
      if(running.has(key)||running.size>=5)return ctx.reply('⏳ Search busy. Thori der baad try karein.')
      sessions.delete(key);running.add(key)
      try{
        if(isApi&&!api.keyOf('neoxr'))return ctx.reply('❌ NEOXR_API_KEY configure nahi hai. Keyless test: '+p+'vsearch <name>')
        const rows=normalizeResults(await search(text))
        if(!rows.length)return ctx.reply('❌ Is name ka koi valid supported video result nahi mila.')
        saveSession(key,rows)
        return ctx.reply('🔎 *'+source+' results*\n\n'+rows.map((r,i)=>(i+1)+'. '+r.title+(r.channel?' — '+r.channel:'')+(r.duration?' · '+r.duration:'')).join('\n')+'\n\nApni authorized video download karein: '+p+name+' pick <number>\nResults 5 minutes tak valid.')
      }catch(err){
        if(isApi)return ctx.reply(api.errorMessage(err)+' Neoxr access/quota check karein. Bina key ka separate test: '+p+'vsearch <name>')
        return ctx.reply('❌ Keyless YouTube search fail. Website access aur hosting network check karein.')
      }finally{running.delete(key)}
    }
  }
}
module.exports={make,normalizeResults,apiSearch,keylessSearch,nonAdult,saveSession,loadSession}
