'use strict'
const { test, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { setTimeout: sleep } = require('node:timers/promises')
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'astra-telegram-'))
process.env.DATA_DIR = dir
process.env.OWNER_NUMBER = '923000000000'
process.env.HM_SECRET = require('node:crypto').randomBytes(32).toString('hex')
process.env.TELEGRAM_API_ID = '12345'
process.env.TELEGRAM_API_HASH = 'a'.repeat(32)
after(() => fs.rmSync(dir, { recursive: true, force: true }))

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
  await call('/ping', {chatId:123, out:false})
  assert.equal(sent[1].peer, 'me')
  assert.match(sent[1].message,/Pong/)
  await call('.ig https://example.com')
  assert.match(sent[2].message,/instagram\.com/)
  await call('.translate')
  assert.match(sent[3].message,/language/)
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
  for (const cmd of commands) assert.ok(sent[0].caption.includes('.'+cmd))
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
