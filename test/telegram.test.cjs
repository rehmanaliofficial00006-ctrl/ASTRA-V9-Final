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
process.env.TELEGRAM_CHAT_ID = 'me'
process.env.TELEGRAM_API_ID = '12345'
process.env.TELEGRAM_API_HASH = 'a'.repeat(32)
after(() => process.once('exit', () => {
  process.chdir(cwd)
  fs.rmSync(dir, { recursive:true, force:true })
}))

const { createDevice } = require('../lib/telegram/device')
const { handler, commands } = require('../lib/telegram/commands')
const { Api } = require('telegram')
const me = { id: 123, firstName: 'Ali', lastName: 'Khan' }
const file = path.join(dir, '.astra-private', 'telegram.session')

async function waitFor(condition) {
  for (let i = 0; i < 200; i++) {
    if (condition()) return
    await sleep(10)
  }
  assert.fail('Timed out waiting for state')
}

test('optional setup, session-bound QR, 2FA, encrypted restart and unlink', async () => {
  const sessions = []
  let scan, logout, destroyed = 0
  const device = createDevice({ file, connect(session) {
    sessions.push(session)
    return {
      async connect() {},
      async signInUserWithQrCode(keys, flow) {
        assert.equal(keys.apiId, 12345)
        await flow.qrCode({ token: Buffer.from('fake-token'), expires: Date.now() / 1000 + 30 })
        await new Promise(resolve => { scan = resolve })
        if (await flow.password() !== 'test-only') throw Error('Rejected')
      },
      session: { save: () => 'mock-session' },
      getMe: async () => me,
      addEventHandler(fn, builder) { assert.equal(typeof fn, 'function'); assert.equal(builder.forwards, false) },
      async destroy() { destroyed++ },
      async invoke(req) { logout = req instanceof Api.auth.LogOut }
    }
  } })
  const state = () => device.status('admin')
  process.env.TELEGRAM_API_ID = ''
  assert.equal(state().state, 'disabled')
  assert.equal(await device.action('admin', 'link'), false)
  assert.equal(sessions.length, 0)
  process.env.TELEGRAM_API_ID = '12345'
  assert.equal(device.restore(), false)
  assert.equal(await device.action('admin', 'link'), true)
  assert.equal(await device.action('admin', 'link'), false)
  await waitFor(() => state().state === 'scan')
  assert.match(state().qr, /^data:image\/png;base64,/)
  assert.deepEqual(device.status('other'), { state: 'busy' })
  assert.equal(device.cancel('other'), false)
  scan()
  await waitFor(() => state().state === 'password')
  assert.equal(state().qr, undefined)
  assert.equal(await device.action('other', 'verify', 'test-only'), false)
  assert.equal(await device.action('admin', 'verify', 'test-only'), true)
  await waitFor(() => state().state === 'linked')
  const stored = fs.readFileSync(file, 'utf8')
  assert.match(stored, /^enc:v1:/)
  assert.doesNotMatch(stored + JSON.stringify(state()), /mock-session|test-only|fake-token/)
  assert.equal(fs.statSync(file).mode & 0o777, 0o600)
  device.stop()
  assert.equal(device.restore(), true)
  await waitFor(() => state().state === 'linked')
  assert.deepEqual(sessions, ['', 'mock-session'])
  assert.equal(await device.action('admin', 'unlink'), true)
  assert.equal(logout, true)
  assert.equal(destroyed, 2)
  assert.equal(fs.existsSync(file), false)
  assert.equal(await device.action('admin', 'link'), true)
  await waitFor(() => state().state === 'scan')
  assert.equal(device.cancel('admin'), true)
  scan()
  await sleep(10)
  assert.equal(state().state, 'idle')
  assert.equal(fs.existsSync(file), false)
})

test('outgoing and Saved Messages only, with deduplication, scoped replies and no WA controls', async () => {
  const sent = []
  const sendMessage = async (peer, data) => sent.push({peer, ...data})
  const receive = handler({sendMessage}, me, () => true)
  let id = 0
  const call = (message, extra = {}) => receive({ message: {
    message, out: true, senderId: 123, chatId: -987, getInputChat: async () => 'group', id: ++id, ...extra
  } })
  process.env.TELEGRAM_CHAT_ID = '-987'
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
  assert.equal(sent[0].peer, 'group')
  assert.match(sent[0].message,/30/)
  process.env.TELEGRAM_CHAT_ID = 'me'
  await call('/ping', {chatId:123, out:false})
  assert.equal(sent[1].peer, 'me')
  assert.match(sent[1].message,/Pong/)
  process.env.TELEGRAM_CHAT_ID = '-987'
  await call('.ig https://example.com')
  assert.match(sent[2].message,/instagram\.com/)
  await call('.translate')
  assert.match(sent[3].message,/language/)
  process.env.TELEGRAM_CHAT_ID = 'me'
})

test('real GramJS event, personalized menu image and uploaded song in order', async () => {
  const song = require('../lib/menu-song')
  fs.mkdirSync(path.dirname(song.file()), {recursive:true})
  fs.writeFileSync(song.file(), 'sample')
  require('../lib/botcustom').savePatch({menuWithAudio:true, menuAudio:song.marker})
  const sent = []
  const receive = handler({ sendFile: async (_, data) => sent.push(data) }, me, () => true)
  const builder = new (require('telegram/events').NewMessage)({ forwards:false })
  const event = builder.build(new Api.UpdateShortMessage({ userId:123, out:true, id:90, message:'.menu' }), null, 123)
  await receive(event)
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
    }, me, () => true)
    await receive({message:{id:21, chatId:123, out:true, message:'.play https://youtu.be/abcdefghijk'}})
    assert.deepEqual(sent, [['me', 'test.mp3']])
  } finally { dl.fetchAndSend = original }
})

test('Pairing tab keeps WhatsApp actions and drives Telegram QR and password controls', async () => {
  const { JSDOM } = require('jsdom')
  const dom = new JSDOM(require('../lib/webadmin-ui').ADMIN_HTML(), {
    url:'https://localhost/admin', runScripts:'outside-only'
  })
  const w = dom.window
  const find = s => w.document.querySelector(s)
  let state = 'idle'
  w.fetch = async (url, options) => {
    const route = url.split('/').pop()
    if (route !== 'telegram') return {status:200,json:async () => ({ok:true,csrf:'test'})}
    if (options.body) {
      const data = JSON.parse(options.body)
      assert.equal(options.headers['x-csrf-token'], 'test')
      if (data.action === 'link') {
        assert.equal(data.confirmPassword, 'mock')
        state = 'scan'
      } else if (data.action === 'verify') {
        assert.equal(data.password, 'test-2fa')
        state = 'linked'
      }
    }
    return {status:200,json:async () => ({ok:true, state, qr:'data:image/png;base64,AA==', saved:state==='linked'})}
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
    await waitFor(() => find('#telegramDevice img'))
    state = 'password'
    find('[data-tg="refresh"]').click()
    await waitFor(() => find('#tgPw'))
    find('#tgPw').value = 'test-2fa'
    find('[data-tg="verify"]').click()
    await waitFor(() => find('[data-tg="unlink"]'))
    assert.equal(find('#tgPw'), null)
    assert.equal(find('#mPw').value, '')
    assert.equal(find('#telegramDevice img'), null)
  } finally { w.close() }
})

function simulator() {
  const log = []
  const receive = handler({
    async sendMessage(peer, data) { log.push({peer,...data}) },
    async sendFile(peer, data) { log.push({peer,...data}) }
  },me,()=>true)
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

test('Telegram reminder and bookmarks go to self, poll uses a serializable Telegram payload',async () => {
  const call=simulator()
  process.env.TELEGRAM_CHAT_ID = '-65'
  const fromGroup={chatId:-65,getInputChat:async()=>'group'}
  const [scheduled,confirmation]=await call('.remind 15m call mom',fromGroup)
  assert.equal(scheduled.peer,'me')
  assert.ok(Math.abs(scheduled.schedule-Date.now()/1000-900)<3)
  assert.equal(confirmation.peer,'group')
  assert.equal((await call('.remind 0m invalid',fromGroup))[0].schedule,undefined)
  const [saved]=await call('.save',{ ...fromGroup,replyTo:{replyToMsgId:5},getReplyMessage:async()=>({message:'meeting',chatId:-65}) })
  assert.match(saved.message,/meeting/)
  assert.equal(saved.peer,'me')
  const [sent]=await call('.poll Plan? | Park | Cafe',fromGroup)
  assert.equal(sent.peer,'group')
  assert.ok(sent.file instanceof Api.InputMediaPoll)
  assert.ok(sent.file.getBytes().length>0)
  assert.equal(sent.file.poll.answers.length,2)
  process.env.TELEGRAM_CHAT_ID = 'me'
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

test('one exact chat only, including marked IDs, with no fallback when missing or malformed',async t=>{
  t.after(()=>{process.env.TELEGRAM_CHAT_ID='me'})
  const call=simulator()
  const chatId=-1001234567890n
  const group={chatId,getInputChat:async()=>'group'}
  for(const bad of ['', '*', '0', 'me,123', '123.0', '123,456', '0123']) {
    process.env.TELEGRAM_CHAT_ID=bad
    assert.deepEqual(await call('.ping'),[])
    assert.deepEqual(await call('.id',group),[])
  }
  process.env.TELEGRAM_CHAT_ID=String(chatId)
  assert.deepEqual(await call('/ping'),[])
  assert.deepEqual(await call('.chatid',{...group,chatId:chatId+1n}),[])
  assert.deepEqual(await call('.menu',{...group,out:false,senderId:456}),[])
  const [reply]=await call('/chatid',group)
  assert.equal(reply.peer,'group')
  assert.match(reply.message,/-1001234567890/)
  process.env.TELEGRAM_CHAT_ID='me'
  assert.deepEqual(await call('.ping',group),[])
  assert.match((await call('.ping'))[0].message,/Pong/)
})

test('personal phone login, optional 2FA, encrypted restore and no session replacement',async t=>{
  const {login}=require('../lib/telegram/login')
  const device=require('../lib/telegram/device')
  const file=path.join(dir,'.astra-private','code.session')
  t.after(()=>fs.rmSync(file,{force:true}))
  const lines=[]
  const inputs=['+15555550199','01234','abc-2fa','y']
  let closed=0
  const api={
    ask:async()=>inputs.shift(), report:line=>{lines.push(line)},
    device:{...device,sessionFile:()=>file,makeClient:()=>({
      async connect(){},async destroy(){closed++},
      async signInUser(keys,flow){
        assert.equal(keys.apiId,12345)
        assert.equal(flow.phoneNumber,'+15555550199')
        assert.equal(await flow.phoneCode(),'01234')
        assert.equal(await flow.password(),'abc-2fa')
        return me
      },
      session:{save:()=> 'test-code-session'},
      async getDialogs(){return [{title:'Study\nGroup',id:-456},{entity:{broadcast:true},title:'News',id:-789}]}
    })}
  }
  assert.equal(await login(api),true)
  assert.equal(closed,1)
  assert.equal(inputs.length,0)
  assert.ok(lines.includes('-456  Study Group'))
  assert.doesNotMatch(lines.join(' '),/News|test-code-session|555555|01234|abc-2fa/)
  const data=fs.readFileSync(file,'utf8')
  assert.match(data,/^enc:v1:/)
  assert.equal(fs.statSync(file).mode&0o777,0o600)
  assert.throws(()=>device.saveNewSession(file,'other-session'),{code:'EEXIST'})
  assert.equal(await login(api),undefined)
  assert.equal(fs.readFileSync(file,'utf8'),data)
  const restored=createDevice({file,connect(session){
    assert.equal(session,'test-code-session')
    return {async connect(){},getMe:async()=>me,addEventHandler(){},session:{save:()=>session},async destroy(){}}
  }})
  t.after(()=>restored.stop())
  assert.equal(restored.restore(),true)
  await waitFor(()=>restored.status().state==='linked')
  assert.equal(restored.status().chat,'123')
})

test('phone login stops after Telegram rate limit, hides error details and rejects non-TTY',async()=>{
  const {login}=require('../lib/telegram/login')
  const file=path.join(dir,'failed.session')
  let calls=0
  const lines=[]
  await login({ask:async()=>'+15555550199',report:v=>{lines.push(v)},device:{
    settings:()=>({}),sessionFile:()=>file,makeClient:()=>({
      async connect(){},async destroy(){},async signInUser(keys,flow){
        calls++
        await flow.onError(Object.assign(Error('sensitive'),{seconds:125}))
      }
    })
  }})
  assert.equal(calls,1)
  assert.equal(fs.existsSync(file),false)
  assert.match(lines[0],/125 seconds/)
  assert.doesNotMatch(lines[0],/sensitive/)
  const proc=require('node:child_process').spawnSync(process.execPath,[require.resolve('../lib/telegram/login')],{input:'dummy',encoding:'utf8'})
  assert.equal(proc.status,1)
  assert.match(proc.stderr,/interactive terminal/)
})
