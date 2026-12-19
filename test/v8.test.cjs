'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { registerPlugins, triggers } = require('../lib/plugin-registry')
const root = path.resolve(__dirname, '..')
const dir = path.join(root, 'plugins')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'abdul-commands-'))
const cwd = process.cwd()
process.chdir(tmp)
process.env.DATA_DIR = tmp
process.env.OWNER_NUMBER = '923000000000'
process.env.YTDLP_AUTO_INSTALL = '0'
// This runs in its own process. No WhatsApp connection or provider traffic.
require('node:net').Socket.prototype.connect = function () { throw new Error('Offline test') }

async function main() {
  const plugins = new Map(), hooks = [], found = []
  const cats = require('../lib/categories')
  const reg = require('../lib/adapter/modreg')
  global.__vanPlugins = () => [...new Set(plugins.values())]
  for (const file of fs.readdirSync(dir, { recursive: true }).sort()) {
    if (!file.endsWith('.js') || file.split(path.sep).some(s => s.startsWith('.'))) continue
    const full = path.join(dir, file)
    const plugin = require(full)
    if (plugin.hook) {
      assert.ok(plugin.passive || plugin.onParticipants || plugin.init, file)
    } else {
      assert.equal(typeof plugin.run, 'function', file)
      triggers(plugin)
      plugin.category = cats.canon(plugin.category)
    }
    found.push({ file, full, plugin, hook: plugin.hook })
  }
  registerPlugins(found, plugins, hooks, dir)
  const active = new Set(plugins.values())
  const lost = found.filter(p => !p.hook && !active.has(p.plugin)).map(p => p.file)
  assert.deepEqual(lost, [], 'Completely shadowed plugins: ' + lost.join(', '))
  for (const [cmd, plugin] of plugins) {
    assert.ok(triggers(plugin).includes(cmd), cmd)
    for (const alias of triggers(plugin)) assert.equal(plugins.get(alias), plugin, alias)
  }
  const v7=fs.readFileSync(path.join(__dirname,'v7-names.txt'),'utf8').trim().split(/\r?\n/)
  assert.equal(v7.length,8475)
  for(const n of v7)assert.ok(plugins.has(n),n)
  const {index,definitions}=require('../lib/v8/registry')
  const {details}=require('../lib/v8/main')
  const state=require('../lib/v8/store'),cards=require('../lib/v8/cards')
  const idx=index(plugins),sharp=require('sharp'),kit=require('../lib/kit')
  const sender='923111111111@s.whatsapp.net',group='123456789@g.us'
  const sent=[],buttons=[]
  const meta={subject:'Lahore Club',participants:[{id:sender,notify:'Sara'}]}
  const sock={groupMetadata:async()=>meta,sendMessage:async(j,c)=>{sent.push(c.text||c.caption);return {key:{id:'1'}}},
    sendButtons:async(j,c)=>{sent.push(c.text);buttons.push(...c.buttons);return {key:{id:'2'}}}}
  const run=async(command,text='',over={})=>{
    const p=plugins.get(command),isGroup=!!p.group
    const ctx={sock,command,text,body:'!'+command+' '+text,prefix:'!',args:text.split(' '),sender,from:isGroup?group:sender,isGroup,isOwner:true,isAdmin:true,isPremium:false,
      groupMetadata:meta,msg:{pushName:'Sara',key:{remoteJid:sender}},config:{richMode:true},reply:async t=>sent.push(String(t)),react:async()=>{},
      reloadPlugins:()=>({loaded:active.size,failed:[]}),...over}
    const i=sent.length
    await p.run(ctx)
    assert.ok(sent.length>i&&sent.at(-1),command+' returned no message')
    return sent.slice(i).join('\n')
  }
  assert.match(await run('dashboard'),/Commands/)
  assert.doesNotMatch(await run('dashboard','',{isGroup:true}),/Commands/)
  assert.match(await run('updates'),/V9/)
  assert.match(await run('feedback'),/report/i)
  assert.match(await run('myusage','',{isGroup:true}),/private/i)
  assert.match(await run('bep'),/Misaal/)
  assert.match(await run('breakeven','5000 25 15'),/500 unit/)
  assert.match(await run('c4'),/CONNECT 4/)
  assert.match(await run('ms','asaan'),/MINESWEEPER/)
  assert.match(await run('checkprofile'),/CEK PROFIL/)
  assert.doesNotMatch(await run('listbuah'),/NaN|undefined/)
  assert.match(await run('soundmeme2'),/naam/i)
  assert.match(await run('pinvid'),/firefly|pinterest|pinvid/i)
  const orig=kit.getImage
  const image=await sharp({create:{width:96,height:80,channels:4,background:'#39bca560'}}).png().toBuffer()
  kit.getImage=async()=>({buffer:image})
  const names=new Set(),buttonIds=new Set()
  for(const a of idx.byGroup.values())for(const n of a){assert.ok(!names.has(n));names.add(n)}
  assert.deepEqual(names,new Set(idx.names))
  assert.deepEqual(new Set(idx.allNames),new Set(plugins.keys()))
  assert.ok(idx.names.length<idx.allNames.length)
  assert.ok(!names.has('fancy')&&names.has('font'))
  for (const [n,primary] of idx.canonical) {
    assert.equal(plugins.get(n),plugins.get(primary),n)
    assert.ok(names.has(primary)||primary.startsWith('v7'),n)
  }
  assert.ok((await run('searchcmd','fancy')).includes('!fancy'))
  assert.ok((await run('help','fancy')).includes('!font'))
  assert.ok(!(await run('help','ban')).includes('!unban'))
  assert.ok(!(await run('help','fontbold')).includes('!fontitalic'))
  for (const [a,b] of [['opengc','closegc'],['weekly','monthly'],['ban','unban'],['setintro','intro'],['addlist','dellist']]) {
    assert.ok(names.has(a)&&names.has(b),a+' / '+b)
    assert.notEqual(idx.canonical.get(a),idx.canonical.get(b))
  }
  assert.equal(idx.canonical.get('fontstyle'),'font')
  assert.equal(idx.canonical.get('totalfitur2'),'totalcommands')
  assert.match(await run('runtime'),/Chalte hue/)
  assert.doesNotMatch(await run('version'),/Pong/)
  const {sc}=require('../lib/fonts')
  assert.ok((await run('menu','text')).includes('┋⬡ '+sc('font')+'\n'))
  assert.ok((await run('menu','all 999999')).includes(sc(idx.displayNames.at(-1))))
  assert.ok((await run('totalcommands')).includes(idx.displayNames.length+' commands'))
  assert.ok((await run('totalfitur2')).includes(String(idx.displayNames.length)))
  assert.equal(cards.clip('A👩🏽‍💻B',4),'A')
  assert.equal(cards.number(2),2)
  assert.equal(cards.number(null),null)
  assert.equal(cards.number(' Royal Black '),1)
  console.log('PASS menu entries',idx.displayNames.length,'registered names',idx.allNames.length)
  await require('./menu-audit.cjs')(plugins, root)
  for (const [k, a] of [...idx.displayGroups, ...[...idx.displayCategories].map(([k,v])=>['tag-'+k,v])]) {
    const body = await run('menu',k+' 999999')
    const displayed = new Set(body.split('\n').flatMap(line=>{const m=line.match(/^┋ ⬡ \*(\S+)\*$/);return m?[m[1]]:[]}))
    for (const n of a) assert.ok(displayed.has(sc(n)), n+' missing in '+k)
    assert.doesNotMatch(body, /(?:Next|Previous|page) \d/i)
  }
  for(const n of idx.allNames){
    assert.equal(typeof plugins.get(n).run,'function')
    assert.ok(details(n,plugins.get(n),'!').usage.startsWith('!'+n))
    assert.ok((await run('help',n)).includes('!'+n),n)
  }
  console.log('PASS registry, help',idx.allNames.length,'groups',idx.allByGroup.size)
  for(const d of definitions)for(const c of d.names){
    const q=c==='storage'?'system':c==='setmenustyle'?'rich':d.example
    if(d.role){
      const denied=await run(c,q,{isOwner:false,isAdmin:false})
      assert.match(denied,/owner|admin/i,c)
      if(plugins.get(c).group)assert.match(await run(c,q,{isGroup:false}),/group/i,c)
    }
    await run(c,q)
  }
  kit.getImage=orig
  await run('setlanguage','roman')
  await run('lang','roman')
  console.log('PASS v8 routes',definitions.flatMap(d=>d.names).length)
  for(const q of ['','all','list','2','tags'])await run('menu',q)
  for(const b of buttons){
    const j=JSON.parse(b.buttonParamsJson)
    const ids=j.sections?j.sections.flatMap(s=>s.rows.map(r=>r.id)):[j.id]
    for(const id of ids){
      assert.ok(id.startsWith('!')&&plugins.has(id.slice(1).split(' ')[0]),id)
      buttonIds.add(id)
    }
  }
  console.log('PASS unique button routes',buttonIds.size)
  const failSock={...sock,sendButtons:async()=>{throw Error('no buttons')},sendMessage:async(j,c)=>{if(c.image)throw Error('no images');sent.push(c.text)}}
  assert.match(await run('allmenu','',{sock:failSock}),new RegExp('Abdul MD|ASTRA|'+require('../lib/fonts').bold('ABDUL MD')))
  const quick=await run('quickmenu')
  assert.ok(quick.includes('!allmenu') && quick.length < 800)
  assert.match(await run('findcmd','lahore ka mausam'),/!weather/)
  assert.match(await run('quickmenu'),/!dashboard/)
  assert.match(await run('theme','Neon Blue',{isOwner:false}),/mehfooz/)
  assert.match(await run('mytheme'),/Neon Blue/)
  await run('fav','ping')
  assert.match(await run('favlist'),/!ping/)
  assert.doesNotMatch(await run('favlist','',{isGroup:true}),/!ping/)
  state.record(sender,'ping');state.record(sender,'ping SECRET')
  assert.deepEqual(state.user(sender).recent,['ping'])
  assert.doesNotMatch(await run('recent','',{sender:'another'}),/!ping/)
  await run('clearrecent');assert.deepEqual(state.user(sender).recent,[])
  for(const [lang,re] of [['en',/saved/],['ur',/محفوظ/],['hi',/सहेजे/],['roman',/mehfooz/]])assert.match(await run('lang',lang),re)
  await run('setwelcome','{mention} {name} {number} {group} {members} {date} {time}')
  assert.match(await run('previewwelcome'),/Sara.*Lahore Club/)
  await run('setwelcome','Hi {user} in {group} ({count})')
  assert.match(await run('previewwelcome'),/Hi @923111111111 in Lahore Club \(1\)/)
  await run('setwelcomebg',' RESET ')
  assert.equal(state.group(group).welcomeBackground,false)
  state.record(sender,'favorite')
  assert.deepEqual(state.user(sender).recent,[])
  assert.equal(state.throttle(sender,'a','id',10),undefined)
  assert.equal(state.throttle(sender,'a','id',20),'duplicate')
  assert.equal(state.throttle(sender,'a','id2',25),'limit')
  state.save(true)
  const file=path.join(tmp,'database','preferences-v8.json')
  assert.ok(fs.existsSync(file))
  fs.writeFileSync(file,'{broken')
  delete require.cache[require.resolve('../lib/v8/store')]
  assert.equal(require('../lib/v8/store').user(sender).theme,2)
  const {status}=require('../lib/v8/diagnostics')
  assert.equal(status('mock',{run(){},apiKeyName:'MD_NO_SUCH_KEY'}),1)
  assert.equal(status('missing'),3)
  const locale=require('../lib/v8/locale')
  // The corruption recovery check above intentionally reloaded the store module.
  const recovered=require('../lib/v8/store')
  recovered.user('user-X').lang='hi'
  const parallel=await Promise.all([sender,'user-X'].map(id=>locale.run({sender:id},async()=>{
    await new Promise(r=>setImmediate(r))
    return locale.content({text:'Berhasil disimpan',caption:'!play https://example.org/a?b=1',id:'!play'})
  })))
  assert.match(parallel[0].text,/mehfooz/)
  assert.match(parallel[1].text,/सहेजे/)
  assert.ok(parallel.every(x=>x.caption==='!play https://example.org/a?b=1'&&x.id==='!play'))
  const renderings=new Set()
  for(let i=1;i<=10;i++){
    const b=await cards.draw({theme:i,title:'Abdul MD',subtitle:'Assalam o Alaikum, Sara',detail:'Lahore Club   /   128 members',photo:i===2?image:null})
    assert.equal((await sharp(b).metadata()).width,1080)
    renderings.add(require('node:crypto').createHash('sha256').update(b).digest('hex'))
    if(process.argv.includes('--sample')&&i===10)fs.writeFileSync(path.join(root,'sample.jpg'),b)
  }
  assert.equal(renderings.size,10)
  const stickers=require('../lib/stickerkit')
  const sticker=await sharp(await stickers.imageToWebp(image)).metadata()
  assert.ok(sticker.hasAlpha&&sticker.width===512)
  const anim=await sharp(Buffer.concat([Buffer.alloc(16*16*3,80),Buffer.alloc(16*16*3,200)]),{raw:{width:16,height:32,channels:3,pageHeight:16}}).gif({delay:[120,120]}).toBuffer()
  const moving=await stickers.videoToWebp(anim)
  assert.ok((await sharp(moving,{animated:true}).metadata()).pages>=2)
  console.log('PASS persistence, privacy, fallback, rendering, transparent + animated stickers')
}
main().then(() => finish(0), e => { console.error(e); finish(1) })
function finish(code) {
  // Database shutdown handlers must flush inside the disposable directory first.
  process.once('exit', () => {
    process.chdir(cwd)
    fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 })
  })
  process.exit(code)
}
