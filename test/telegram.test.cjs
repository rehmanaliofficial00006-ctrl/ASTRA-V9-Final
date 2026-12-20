'use strict'
const { test, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { setTimeout: sleep } = require('node:timers/promises')
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'astra-telegram-'))
const cwd = process.cwd()
process.chdir(dir)
process.env.DATA_DIR = dir
process.env.OWNER_NUMBER = '923000000000'
process.env.HM_SECRET = require('node:crypto').randomBytes(32).toString('hex')
after(() => process.once('exit', () => {
  process.chdir(cwd)
  fs.rmSync(dir, { recursive:true, force:true })
}))

const { createBot } = require('../lib/telegram/bot')
const { handler, commands } = require('../lib/telegram/commands')
const { createApi } = require('../lib/telegram/api')
const me = { id: 123, firstName: 'Ali', lastName: 'Khan' }


async function waitFor(condition) {
  for (let i = 0; i < 200; i++) {
    if (condition()) return
    await sleep(10)
  }
  assert.fail('Timed out waiting for state')
}

test('only the configured owner and chat, deduplication and no WA controls', async () => {
  const sent = []
  const sendMessage = async (peer, data) => sent.push({peer, ...data})
  const receive = handler({sendMessage}, me, () => true, '-987', 'AstraBot')
  let id = 0
  const call = (message, extra = {}) => receive({ message: {
    message, senderId: 123, chatId: -987, id: ++id, ...extra
  } })
  await call('.ping', {out:false, senderId:444})
  await call('.ping', {senderId:456})
  await call('.ping', {fwdFrom:{}})
  await call('.ping', {post:true})
  await call('.ping', {viaBotId:11})
  await call('.claimowner test')
  await call('.vv')
  assert.equal(sent.length, 0)
  await call('.calc (12+3)*2')
  await call('.calc (12+3)*2', {id:8})
  assert.equal(sent.length, 1)
  assert.equal(sent[0].peer, '-987')
  assert.match(sent[0].message,/30/)
  await call('/ping', {chatId:123})
  await call('/ping@OtherBot')
  assert.equal(sent.length,1)
  await call('/ping@AstraBot')
  assert.equal(sent[1].peer, '-987')
  assert.match(sent[1].message,/Pong/)
  await call('.ig https://example.com')
  assert.match(sent[2].message,/instagram\.com/)
  await call('.translate')
  assert.match(sent[3].message,/language/)
})

test('Bot API event, personalized menu image and uploaded song in order', async () => {
  const song = require('../lib/menu-song')
  fs.mkdirSync(path.dirname(song.file()), {recursive:true})
  fs.writeFileSync(song.file(), 'sample')
  require('../lib/botcustom').savePatch({menuWithAudio:true, menuAudio:song.marker})
  const sent = []
  const receive = handler({ sendFile: async (_, data) => sent.push(data) }, me, () => true, '123')
  const api=createApi('fake',new AbortController().signal)
  await receive({message:api.message({from:{id:123},chat:{id:123},message_id:90,text:'.menu'})})
  assert.equal(sent.length, 2)
  assert.equal(sent[0].file.name, 'menu.jpg')
  assert.equal(sent[0].file.buffer[0], 255)
  assert.match(sent[0].caption, /Ali Khan/)
  assert.equal(commands.length, new Set(commands).size)
  const { groups } = require('../lib/telegram/catalog')
  for (const title of Object.keys(groups)) assert.ok(sent[0].caption.includes('.menu ' + title.toLowerCase()))
  assert.ok(sent[0].caption.length <= 1024)
  assert.equal(sent[1].file.name, 'menu.mp3')
  assert.equal(sent[1].file.buffer.toString(), 'sample')
  assert.equal(sent[1].replyTo, 90)
})

test('media adapter uses the shared downloader and sends the result to the original chat', async () => {
  const dl = require('../lib/mediadl')
  const original = dl.fetchAndSend
  const sent = []
  try {
    dl.fetchAndSend = async (sock, from, msg, url, opts) => {
      assert.equal(url, 'https://youtu.be/abcdefghijk')
      assert.equal(opts.audio, true)
      await require('../lib/downloader').sendBuffer(sock, from, msg, Buffer.from('audio'), 'audio', {filename:'test.mp3'})
    }
    const receive = handler({
      sendMessage: async () => {},
      sendFile: async (peer, data) => sent.push([peer, data.file.name])
    }, me, () => true, '123')
    await receive({message:{id:21, chatId:123, senderId:123, message:'.play https://youtu.be/abcdefghijk'}})
    assert.deepEqual(sent, [['123', 'test.mp3']])
  } finally { dl.fetchAndSend = original }
})

test('Pairing tab keeps WhatsApp actions and opens the one-time bot link', async () => {
  const { JSDOM } = require('jsdom')
  const dom = new JSDOM(require('../lib/webadmin-ui').ADMIN_HTML(), {
    url:'https://localhost/admin', runScripts:'outside-only'
  })
  const w = dom.window
  const find = s => w.document.querySelector(s)
  let paired=false
  w.fetch=async (url,options)=>{
    if(!url.endsWith('/telegram'))return {status:200,json:async()=>({ok:true,csrf:'test'})}
    const result={ok:true,state:'online',name:'AstraBot',secretary:'Reply permission',chat:paired?'123':undefined}
    if(options.body){
      assert.equal(options.headers['x-csrf-token'],'test')
      const data=JSON.parse(options.body)
      assert.equal(data.confirmPassword,'mock')
      assert.equal(data.action,'link')
      result.url='https://t.me/AstraBot?start=single_use'
    }
    return {status:200,json:async()=>result}
  }
  try {
    const js = [...w.document.scripts].find(s => s.textContent.includes('function telegramPanel'))
    w.eval(js.textContent)
    await waitFor(() => find('[data-tab="pairing"]'))
    find('[data-tab="pairing"]').click()
    await waitFor(() => find('[data-tg="link"]'))
    assert.ok(find('[data-act="main-pair"]'))
    find('[data-tg="link"]').click()
    find('#mPw').value = 'mock'
    find('#mOk').click()
    await waitFor(()=>find('#telegramDevice a'))
    assert.equal(find('#telegramDevice a').href,'https://t.me/AstraBot?start=single_use')
    assert.equal(find('#telegramDevice input'),null)
    paired=true
    find('[data-tg="refresh"]').click()
    await waitFor(()=>find('[data-tg="unlink"]'))
    assert.equal(find('#telegramDevice a'),null)
    assert.match(find('#telegramDevice').textContent,/Chat ID 123/)
    assert.match(find('#telegramDevice').textContent,/Secretary Mode.*Reply permission/)
  } finally { w.close() }
})

function simulator(selected='123') {
  const log = []
  const receive = handler({
    async sendMessage(peer, data) { log.push({peer,...data}) },
    async sendFile(peer, data) { log.push({peer,...data}) },
    sendPoll(peer,question,options){log.push({peer,question,options})},
    schedule(peer,message,seconds){log.push({peer,message,seconds})}
  },me,()=>true,selected)
  let id=0
  return async (body, attrs={}) => {
    log.length=0
    await receive({message:{message:body,id:++id,out:true,chatId:123,senderId:123,...attrs}})
    return [...log]
  }
}

test('category menu, complete document, aliases and help cover every registered command', async () => {
  const call=simulator()
  const c=require('../lib/telegram/catalog')
  assert.ok(c.commands.length>1500)
  assert.equal(c.commands.length,new Set(c.commands).size)
  for (const [name,target] of c.aliases) {
    assert.equal(c.resolve(name)?.name,target,name)
    assert.equal(c.commands.includes(name),false,name)
  }
  for (const n of ['eval','ban','vv','rvo','antidelete','pair','autoview','claimowner','kick','restart','setmoviesite','dns','delete','shell','owner','addowner','join','broadcast','getsession']) {
    assert.equal(c.resolve(n),undefined,n)
  }
  const [doc]=await call('.allmenu')
  assert.equal(doc.file.name,'ASTRA-Telegram.txt')
  const list=doc.file.buffer.toString()
  assert.equal(list,fs.readFileSync(path.resolve(__dirname,'../TELEGRAM_COMMANDS.txt'),'utf8').trimEnd())
  for (const n of commands) {
    assert.ok(list.includes('.'+n),n)
    assert.equal(c.resolve(n)?.name,n)
    assert.ok(c.describe(n).startsWith('.'+n),n)
  }
  assert.match((await call('/menu audio'))[0].message,/\.bass/)
  assert.match((await call('.searchcmd font'))[0].message,/font/)
  assert.match((await call('.help sticker'))[0].message,/sticker/i)
})

test('cross-platform text, fonts, conversions, mixed engines and HTML documents',async () => {
  const call=simulator()
  const marker={}
  global.conn=global.mainSock=global.sock=marker
  try {
    for(const [query,expected] of [
      ['.unique One, ONE, two',/One, two/], ['.casing snake HelloWorld',/hello_world/],
      ['.fontdouble CHNPQRZ',/ℂℍℕℙℚℝℤ/], ['.hitungstok 100 10 3',/10\.0/],
      ['.km2mi 10',/6\.2137/], ['.pkquiz',/PAKISTAN/i], ['.hsr-karakter',/Honkai|Seele/i],
      ['.gemini',/gemini/i], ['.gcd 48 18',/6/], ['.shop',/potion/i], ['.blur',/tasveer/]
    ]) {
      const res=await call(query)
      assert.match(res.map(x=>x.message).join('\n'),expected,query)
    }
    assert.equal(global.mainSock,marker)
    assert.equal(global.conn,marker)
    assert.equal(global.sock,marker)
    assert.match((await call('.calchtml'))[0].file.name,/html$/)
  } finally { delete global.mainSock; delete global.sock; delete global.conn }
})

test('Bot reminders stay in selected chat, bookmarks in private, polls use Bot API',async()=>{
  const group=simulator('-65')
  const call=simulator()
  const [scheduled,confirmation]=await group('.remind 15m call mom',{chatId:-65})
  assert.equal(scheduled.peer,'-65')
  assert.equal(scheduled.seconds,900)
  assert.equal(confirmation.peer,'-65')
  assert.match((await call('.remind 0m invalid'))[0].message,/Misaal/)
  const [saved]=await group('.save',{chatId:-65,replyTo:{replyToMsgId:5},getReplyMessage:async()=>({message:'meeting',chatId:-65})})
  assert.match(saved.message,/meeting/)
  assert.equal(saved.peer,'123')
  const [sent]=await group('.poll Plan? | Park | Cafe',{chatId:-65})
  assert.equal(sent.peer,'-65')
  assert.deepEqual(sent.options,['Park','Cafe'])
  assert.equal((await call('.cleanlink https://example.org/?foo=1&utm_source=test'))[0].message,'https://example.org/?foo=1')
  assert.equal((await call('.textfile سلام'))[0].file.buffer.toString(),'سلام')
  assert.equal((await call('.pdf This is a test'))[0].file.buffer.subarray(0,4).toString(),'%PDF')
})

test('caption and reply edits use actual image, audio and video buffers, bounded to this chat',async () => {
  const call=simulator()
  const sharp=require('sharp')
  const image=await sharp({create:{width:100,height:80,channels:3,background:'#ff0000'}}).png().toBuffer()
  let downloads=0
  const src=(data,mimeType)=>({chatId:123,file:{size:data.length,mimeType},downloadMedia:async()=>{ downloads++;return data }})
  const quoted=data=>({replyTo:{replyToMsgId:5},getReplyMessage:async()=>data})
  const photo=src(image,'image/png')
  const [info]=await call('.fileinfo',quoted(photo))
  assert.match(info.message,/image\/png/)
  assert.equal(downloads,0)
  for (const other of [{noforwards:true},{media:{ttlSeconds:15}},{chatId:900},{file:{size:80*1024*1024,mimeType:'image/png'}}]) {
    await call('.gray',quoted({...photo,...other}))
  }
  assert.equal(downloads,0)
  const [edited]=await call('.gray',quoted(photo))
  const rgb=await sharp(edited.file.buffer).raw().toBuffer()
  assert.ok(Math.abs(rgb[0]-rgb[1])<3)
  const [resized]=await call('.resize 64x64',photo)
  assert.equal((await sharp(resized.file.buffer).metadata()).width,64)
  const [pdf]=await call('.img2pdf',quoted(photo))
  assert.equal(pdf.file.buffer.subarray(0,4).toString(),'%PDF')
  const exec=require('node:child_process').execFileSync
  const audio=exec('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:duration=1','-f','mp3','pipe:1'])
  const [bass]=await call('.bass',quoted(src(audio,'audio/mpeg')))
  assert.ok(bass.file?.buffer?.length>500,bass.message)
  const video=exec('ffmpeg',['-v','error','-f','lavfi','-i','color=blue:size=96x64:duration=1','-c:v','libx264','-movflags','frag_keyframe+empty_moov','-f','mp4','pipe:1'])
  const [frame]=await call('.vframe 0',quoted(src(video,'video/mp4')))
  assert.ok(frame.file?.buffer?.length,frame.message)
  assert.equal((await sharp(frame.file.buffer).metadata()).height,64)
})

function harness(t, env={}, filename='bot.json', botId=456, lookup=async()=>({})) {
  const calls=[]
  let next, id=0, time=Date.now()
  const file=path.join(dir,filename)
  const token='456:'+'x'.repeat(35)
  const bot=createBot({env:{TELEGRAM_BOT_TOKEN:token,...env},file,now:()=>time,
    apiFactory:(secret,signal)=>createApi(secret,signal,async (url,opts)=>{
      assert.ok(url.startsWith('https://api.telegram.org/bot'+token+'/'))
      const command=url.split('/').pop()
      const args=opts.body instanceof FormData?opts.body:JSON.parse(opts.body)
      const ok=result=>({json:async()=>({ok:true,result})})
      if(command==='getMe')return ok({id:botId,is_bot:true,username:'AstraBot'})
      if(command==='getUpdates')return new Promise(resolve=>{
        assert.deepEqual(args.allowed_updates,['message','business_connection','business_message','edited_business_message','deleted_business_messages'])
        next=updates=>{next=null;resolve(ok(updates))}
      })
      if(command==='getBusinessConnection')return ok(await lookup(args.business_connection_id))
      calls.push({command,args})
      return ok({})
    })
  })
  t.after(()=>bot.stop())
  bot.start()
  async function send(text,from=123,chat=from,extra={}) {
    await waitFor(()=>next)
    next([{update_id:++id,message:{message_id:id,text,chat:{id:chat,type:chat<0?'supergroup':'private'},
      from:{id:from,first_name:'Ali'},...extra}}])
    await waitFor(()=>next)
  }
  async function push(...events) {
    await waitFor(()=>next)
    next(events.map(event=>({update_id:++id,...event})))
    await waitFor(()=>next)
  }
  return {bot,calls,file,send,push,advance:ms=>{time+=ms}}
}

test('token-only pairing requires valid private Start, expires, binds owner, restores and revokes',async t=>{
  const h=harness(t)
  const {bot,send,calls,file}=h
  await waitFor(()=>bot.status().state==='online')
  await send('/start')
  await send('.ping')
  assert.equal(calls.length,0)
  const invite=()=>'/start '+new URL(bot.action('admin','link').url).searchParams.get('start')
  const cancelled=invite()
  bot.cancel('admin')
  await send(cancelled)
  const expired=invite()
  h.advance(181000)
  await send(expired)
  const code=invite()
  await send(code,123,-333)
  await send(code,123,123,{forward_origin:{}})
  assert.equal(calls.length,0)
  await send(code)
  assert.equal(bot.status().chat,'123')
  assert.equal(bot.action('another','link'),false)
  await send(code,555)
  await send('.ping',555)
  await send('.ping',123,-444)
  await send('.ping',123,123,{from:{id:123,is_bot:true}})
  assert.equal(calls.length,1)
  await send('/ping')
  assert.match(calls[1].args.text,/Pong/)
  await send('/remind 1m private task')
  assert.doesNotMatch(JSON.stringify(bot.status())+fs.readFileSync(file,'utf8'),/private task|xxxx|start=/)
  assert.equal(fs.statSync(file).mode&0o777,0o600)
  bot.stop()
  const again=harness(t)
  await waitFor(()=>again.bot.status().state==='online')
  again.advance(400000)
  await again.bot.flush()
  assert.match(again.calls[0].args.text,/private task/)
  await again.send('/chatid')
  assert.match(again.calls[1].args.text,/123/)
  assert.ok(again.bot.action('admin','unlink'))
  await again.send(code,444)
  await again.send('/ping')
  assert.equal(again.calls.length,2)
})

test('manual chat ID and group sender checks fail closed',async t=>{
  const group=harness(t,{TELEGRAM_CHAT_ID:'-100111',TELEGRAM_OWNER_ID:'123'},'group.json')
  await group.send('/ping',456,-100111)
  await group.send('/ping',123,-100112)
  await group.send('/ping@OtherBot',123,-100111)
  await group.send('/ping@AstraBot',123,-100111)
  assert.equal(group.calls.length,1)
  assert.equal(group.calls[0].args.chat_id,'-100111')
  assert.equal(group.bot.action('admin','link'),false)
  for(const id of ['me','*','123,567','-123','0']){
    const bad=harness(t,{TELEGRAM_CHAT_ID:id},'bad.json')
    await waitFor(()=>bad.bot.status().state==='error')
    assert.equal(bad.bot.action('admin','link'),false)
  }
  const priv=harness(t,{TELEGRAM_CHAT_ID:'123'},'direct.json')
  await priv.send('.ping',555)
  await priv.send('.ping',123)
  assert.equal(priv.calls.length,1)
  const disabled=createBot({env:{},apiFactory:()=>assert.fail()})
  disabled.start()
  assert.equal(disabled.status().state,'disabled')
})

test('Bot API attachment download, multipart uploads, reply metadata and poll',async()=>{
  const calls=[]
  const api=createApi('fake',new AbortController().signal,async(url,opt)=>{
    if(url.endsWith('/getFile'))return Response.json({ok:true,result:{file_path:'photos/file_1.jpg',file_size:3}})
    if(url.endsWith('/photos/file_1.jpg'))return new Response(Buffer.from('pic'))
    calls.push([url.split('/').pop(),opt.body])
    return Response.json({ok:true,result:{}})
  })
  const raw={message_id:5,chat:{id:22},caption:'/gray',photo:[{file_id:'fake',file_size:3}]}
  const msg=api.message(raw)
  assert.equal(msg.message,'/gray')
  assert.equal(msg.file.mimeType,'image/jpeg')
  assert.equal((await msg.downloadMedia({progressCallback:()=>{}})).toString(),'pic')
  for(const name of ['test.jpg','test.mp3','test.mp4','test.pdf']){
    await api.sendFile('22',{file:{name,buffer:Buffer.from('binary')},replyTo:5})
  }
  assert.deepEqual(calls.map(c=>c[0]),['sendPhoto','sendAudio','sendVideo','sendDocument'])
  assert.equal(calls[0][1].get('photo').name,'test.jpg')
  assert.equal(JSON.parse(calls[0][1].get('reply_parameters')).message_id,5)
  await api.sendPoll('22','Test',['A','B'])
  assert.deepEqual(JSON.parse(calls[4][1]).options,[{text:'A'},{text:'B'}])
})

const linked = { id:'biz-987', user:{id:123}, user_chat_id:123, is_enabled:true, rights:{can_reply:true} }
const business = (message_id,text,extra={}) => ({business_message:{
  message_id, text, chat:{type:'private',id:987}, from:{id:123,first_name:'Ali'},
  business_connection_id:linked.id,...extra
}})

test('Secretary authorizes only the paired owner and routes commands to the original business chat',async t=>{
  const h=harness(t,{},'owner.json',456,async()=>linked)
  await h.push({business_connection:linked},business(1,'.ping'))
  assert.equal(h.calls.length,0)
  const invite=h.bot.action('admin','link')
  await h.send('/start '+new URL(invite.url).searchParams.get('start'))
  h.calls.length=0
  await h.push({business_connection:{...linked,user:{id:456}}})
  assert.doesNotMatch(h.bot.status().secretary,/^Connected/)
  await h.push({business_connection:linked})
  assert.match(h.bot.status().secretary,/^Connected/)
  assert.doesNotMatch(JSON.stringify(h.bot.status()),/biz-987/)
  await h.send('/secretary')
  assert.match(h.calls.pop().args.text,/Connected/)
  for(const other of [{from:{id:987}}, {from:{id:123,is_bot:true}}, {sender_business_bot:{id:456}},
    {is_from_offline:true},{forward_origin:{}},{sender_chat:{}},{via_bot:{}},{has_protected_content:true},
    {chat:{type:'group',id:-42}},{chat:{type:'private',id:123}}]){
    await h.push(business(7,'.ping',other))
  }
  await h.send('/ping',123,123,{business_connection_id:linked.id})
  assert.equal(h.calls.length,0)
  await h.push(business(8,'.ping'),business(8,'.ping'))
  assert.equal(h.calls.length,1)
  assert.equal(h.calls[0].args.chat_id,'987')
  assert.equal(h.calls[0].args.reply_parameters.message_id,8)
  assert.match(h.calls[0].args.text,/Pong/)
  await h.push(business(9,'/poll Lunch? | Yes | No'))
  await h.push(business(10,'/textfile testing'))
  await waitFor(()=>h.calls.length===3)
  assert.equal(h.calls[1].command,'sendPoll')
  assert.equal(h.calls[2].command,'sendDocument')
  for(const {args} of h.calls){
    assert.equal(args instanceof FormData ? args.get('business_connection_id') : args.business_connection_id,linked.id)
  }
  await h.push(business(11,'.save test-note'))
  const saved=h.calls.find(c=>c.args.text?.includes('test-note'))
  assert.equal(saved.args.chat_id,'123')
  assert.equal(saved.args.business_connection_id,undefined)
  await h.push(business(12,'.remind 1m private-task'))
  h.advance(61000)
  await h.bot.flush()
  assert.equal(h.calls.at(-1).args.chat_id,'123')
  assert.match(h.calls.at(-1).args.text,/private-task/)
  assert.doesNotMatch(fs.readFileSync(h.file,'utf8'),/test-note|private-task|Lunch/)
  h.calls.length=0
  await h.push({business_connection:{...linked,rights:{}}},business(13,'.ping'))
  assert.match(h.bot.status().secretary,/Reply permission/)
  await h.push({business_connection:{...linked,is_enabled:false}},business(14,'.ping'))
  assert.equal(h.calls.length,0)
  assert.match(h.bot.status().secretary,/Disconnected/)
  assert.doesNotMatch(fs.readFileSync(h.file,'utf8'),/biz-987/)
  await h.push({business_connection:linked})
  assert.ok(h.bot.action('admin','unlink'))
  await h.push(business(15,'.ping'))
  assert.equal(h.calls.length,0)
})

test('Secretary verifies unknown and restored connections and ignores other accounts',async t=>{
  const lookups=[]
  const lookup=async id=>{lookups.push(id);return id===linked.id ? linked : {...linked,id,user:{id:777}}}
  const create=()=>harness(t,{TELEGRAM_CHAT_ID:'123'},'restore-secretary.json',456,lookup)
  const first=create()
  await first.push(business(30,'.ping',{business_connection_id:'other'}))
  assert.equal(first.calls.length,0)
  await first.push(business(31,'.ping'))
  assert.equal(first.calls.length,1)
  first.bot.stop()
  const restored=create()
  await waitFor(()=>restored.bot.status().secretary?.startsWith('Connected'))
  assert.deepEqual(lookups,['other',linked.id,linked.id])
  await restored.push(business(32,'.ping',{chat:{id:999,type:'private'}}))
  assert.equal(restored.calls[0].args.chat_id,'999')
  await restored.send('.ping')
  assert.equal(restored.calls[1].args.business_connection_id,undefined)
  const group=harness(t,{TELEGRAM_CHAT_ID:'-100111',TELEGRAM_OWNER_ID:'123'},'group-secretary.json')
  await group.push({business_connection:linked},business(33,'.ping'))
  assert.equal(group.calls.length,0)
})

test('Secretary cancels pending commands on edit, delete or disconnect, including a late lookup',async t=>{
  let finish
  const h=harness(t,{TELEGRAM_CHAT_ID:'123'},'cancel-secretary.json',456,()=>new Promise(resolve=>{finish=resolve}))
  await h.push(business(41,'.ping'))
  await h.push({business_connection:{...linked,is_enabled:false}})
  finish(linked)
  await sleep(20)
  assert.match(h.bot.status().secretary,/Disconnected/)
  await h.push({business_connection:linked},business(42,'.textfile first'),
    {edited_business_message:business(42,'.ping').business_message},
    business(43,'.textfile second'),{deleted_business_messages:{business_connection_id:linked.id,chat:{id:987},message_ids:[43]}})
  assert.equal(h.calls.length,0)
  await h.push(business(44,'.textfile third'),{business_connection:{...linked,rights:{}}})
  assert.equal(h.calls.length,0)
})

test('Secretary file fallback never drops connection ID or changes peer',async()=>{
  const results=[]
  const api=createApi('fake',new AbortController().signal,async(url,params)=>{
    results.push(params.body.get('business_connection_id'))
    return Response.json(url.endsWith('/sendPhoto')?{ok:false,error_code:400}:{ok:true,result:{}})
  })
  let active=true
  const client=api.forBusiness(linked.id,'987',()=>active)
  await client.sendFile('987',{file:{name:'pic.jpg',buffer:Buffer.from('test')}})
  await assert.rejects(client.sendMessage('876',{message:'wrong peer'}))
  active=false
  await assert.rejects(client.sendMessage('987',{message:'no permission'}))
  assert.deepEqual(results,[linked.id,linked.id])
})
