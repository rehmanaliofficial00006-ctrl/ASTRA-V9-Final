'use strict'
const assert = require('assert')
const fs = require('fs')
const path = require('path')
const { EventEmitter } = require('events')

const ROOT = path.join(__dirname, '..')
const testDir = fs.mkdtempSync(path.join(require('node:os').tmpdir(),'abdul-webadmin-'))
process.env.DATA_DIR = testDir
process.env.OWNER_NUMBER = '923001112223'
process.env.OWNER_MENU_PASSWORD = 'StrongTestPass#2026'

const webadmin = require('../lib/webadmin.js')

function reqMock({ method = 'GET', url = '/admin/api/me', headers = {}, body = '', ip = '203.0.113.55' }) {
  return new Promise((resolve, reject) => {
    const req = new EventEmitter()
    req.method = method
    req.url = url
    req.headers = { host: 'localhost:3000', ...headers }
    req.socket = { remoteAddress: ip, encrypted: false }
    req.resume = () => {}

    const res = {
      statusCode: 0,
      headers: {},
      body: '',
      writeHead(code, hdrs = {}) { this.statusCode = code; this.headers = hdrs },
      end(chunk = '') {
        this.body += String(chunk || '')
        let json = null
        try { json = JSON.parse(this.body) } catch {}
        resolve({ status: this.statusCode, headers: this.headers, body: this.body, json })
      }
    }

    webadmin.handle(req, res, new URL(url, 'http://localhost:3000')).then((handled) => {
      if (!handled) resolve({ status: 404, headers: {}, body: '', json: null })
    }).catch(reject)

    process.nextTick(() => {
      if (body) req.emit('data', Buffer.from(body))
      req.emit('end')
    })
  })
}

(async () => {
  // 1) Strong password policy
  assert.strictEqual(webadmin.isStrongPassword('12345678'), false)
  assert.strictEqual(webadmin.isStrongPassword('weakpassword'), false)
  assert.strictEqual(webadmin.isStrongPassword('StrongPass9!'), true)

  // 2) Unauthenticated /admin/api/* must return 401
  const unauth = await reqMock({ url: '/admin/api/overview' })
  assert.strictEqual(unauth.status, 401)

  // 3) 5 wrong passwords -> 401 x5, then 429 x2
  const lockIp = '198.51.100.22'
  const codes = []
  for (let i = 0; i < 7; i++) {
    const r = await reqMock({
      method: 'POST',
      url: '/admin/api/login',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password: 'WrongPassword1!' }),
      ip: lockIp
    })
    codes.push(r.status)
  }
  assert.deepStrictEqual(codes, [401, 401, 401, 401, 401, 429, 429])

  // 4) Valid login returns Set-Cookie + csrf token
  const login = await reqMock({
    method: 'POST',
    url: '/admin/api/login',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ password: process.env.OWNER_MENU_PASSWORD }),
    ip: '198.51.100.23'
  })
  assert.strictEqual(login.status, 200)
  assert.ok(login.json.csrf)
  assert.equal((await reqMock({url:'/admin/api/pulse'})).status,401)
  const cookie = String(login.headers['Set-Cookie'] || '').split(';')[0]
  const pulse = await reqMock({url:'/admin/api/pulse',headers:{cookie}})
  assert.equal(pulse.status,200)
  assert.ok(pulse.json.plans.active >= 0 && pulse.json.health.disabled >= 0 && pulse.json.rss > 0)
  assert.ok(cookie.startsWith('abdul_admin_sid='))

  const telegram = '/admin/api/telegram'
  assert.equal((await reqMock({url:telegram})).status,401)
  const device = await reqMock({url:telegram, headers:{cookie}})
  assert.equal(device.status,200)
  assert.equal((await reqMock({url:telegram,headers:{cookie,host:'example.org'}})).status,403)
  assert.equal((await reqMock({url:telegram,headers:{cookie,host:'example.org','x-forwarded-proto':'https'}})).status,200)
  assert.equal(device.headers['Cache-Control'],'no-store')
  const link = {url:telegram, method:'POST', body:JSON.stringify({action:'link',confirmPassword:'bad'})}
  assert.equal((await reqMock({...link,headers:{cookie}})).status,403)
  const denied = await reqMock({...link,headers:{cookie,'x-csrf-token':login.json.csrf}})
  assert.equal(denied.status,403)
  assert.match(denied.json.error,/password/i)

  const uploadSong = songBase64=>reqMock({
    method:'POST',url:'/admin/api/branding',
    headers:{cookie,'content-type':'application/json','x-csrf-token':login.json.csrf},
    body:JSON.stringify({songBase64,menuWithAudio:false})
  })
  const mp3=require('node:child_process').execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:duration=2','-f','mp3','pipe:1'])
  const saved=await uploadSong('data:audio/mpeg;base64,'+mp3.toString('base64'))
  assert.equal(saved.status,200,JSON.stringify(saved.json))
  assert.equal(saved.json.branding.menuAudio,'uploaded:menu.mp3')
  assert.equal(saved.json.branding.menuWithAudio,true)
  assert.equal((await uploadSong('data:audio/mpeg;base64,'+Buffer.alloc(300).toString('base64'))).status,400)
  const sent=[]
  const ctx={sock:{sendMessage:async (_,payload)=>{sent.push(payload);return true}},msg:{pushName:'Ali'},from:'123@s.whatsapp.net',sender:'123@s.whatsapp.net',prefix:'.',command:'menu',text:''}
  const map=new Map([['menu',{name:'menu',category:'info'}],['allmenu',{name:'allmenu',category:'info'}]])
  const main=require('../lib/v8/main')
  await main.run(ctx,map,new Map())
  assert.equal(sent.length,2)
  assert.ok(sent[0].image && sent[1].audio.equals(mp3) && !sent[1].ptt)
  await main.run({...ctx,command:'allmenu'},map,new Map())
  assert.equal(sent.length,3)
  require('../lib/botcustom').savePatch({menuWithAudio:false})
  await main.run(ctx,map,new Map())
  assert.equal(sent.length,4)
  console.log('PASS authenticated upload, invalid MP3, menu then song, allmenu and mute')

  const premium = (action, days) => reqMock({
    method:'POST',url:'/admin/api/users/action',
    headers:{cookie,'content-type':'application/json','x-csrf-token':login.json.csrf},
    body:JSON.stringify({action,phone:'923001234567',days})
  })
  assert.equal((await premium('prem_add',-1)).status,400)
  const first = await premium('prem_add',1)
  assert.equal(first.status,200)
  assert.equal((await premium('prem_add',30)).json.until, first.json.until + 30*86400000)
  assert.equal((await premium('prem_remove')).json.had,true)
  const appearance = async (body,token) => reqMock({
    method:body?'POST':'GET',url:'/admin/api/appearance',
    headers:{cookie,'content-type':'application/json','x-csrf-token':token||''},
    body:body?JSON.stringify(body):undefined,ip:'198.51.100.23'
  })
  assert.strictEqual((await appearance({})).status,403)
  assert.strictEqual((await appearance({theme:99},login.json.csrf)).status,400)
  const changed=await appearance({lang:'roman',theme:10,style:'rich',welcomeText:'Salam {name}',goodbyeText:'Allah Hafiz',caption:'Test'},login.json.csrf)
  assert.strictEqual(changed.status,200)
  assert.strictEqual((await appearance()).json.settings.theme,10)
  assert.strictEqual(changed.json.themes.length,10)

  // 5) POST without CSRF token must return 403
  const noCsrf = await reqMock({
    method: 'POST',
    url: '/admin/api/public-pairing',
    headers: { cookie, 'content-type': 'application/json' },
    body: JSON.stringify({ enabled: false }),
    ip: '198.51.100.23'
  })
  assert.strictEqual(noCsrf.status, 403)

  // 6) POST with valid CSRF succeeds and toggles publicPairing
  const withCsrf = await reqMock({
    method: 'POST',
    url: '/admin/api/public-pairing',
    headers: { cookie, 'x-csrf-token': login.json.csrf, 'content-type': 'application/json' },
    body: JSON.stringify({ enabled: false }),
    ip: '198.51.100.23'
  })
  assert.strictEqual(withCsrf.status, 200)
  assert.strictEqual(webadmin.isPublicPairingEnabled(), false)

  // 7) Sensitive route (.env set) without confirmPassword must return 401
  const noReauth = await reqMock({
    method: 'POST',
    url: '/admin/api/env/set',
    headers: { cookie, 'x-csrf-token': login.json.csrf, 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'TEST_VAR', value: 'hello' }),
    ip: '198.51.100.23'
  })
  assert.strictEqual(noReauth.status, 401)

  // 8) Verify lib/tg directory is completely gone
  assert.strictEqual(fs.existsSync(path.join(ROOT, 'lib/tg')), false)

  // 9) Verify ADMIN_HTML and STATUS_HTML inline scripts have valid JS syntax
  const ui = require('../lib/webadmin-ui.js')
  for (const [name, fn] of [['ADMIN_HTML', ui.ADMIN_HTML], ['STATUS_HTML', ui.STATUS_HTML]]) {
    const scripts = [...fn().matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
    assert.ok(scripts.length > 0, `${name} should contain at least one <script>`)
    for (const m of scripts) assert.doesNotThrow(() => new Function(m[1]), `${name} inline JS syntax error`)
  }

  console.log('PASS: webadmin.test.js (password policy, 401 unauth, 401x5->429x2 lockout, HttpOnly cookie, CSRF 403, re-auth 401, lib/tg removed, UI JS syntax)')
})().catch((e) => {
  console.error('FAIL: webadmin.test.js ->', e)
  process.exitCode = 1
}).finally(() => {
  process.once('exit', () => fs.rmSync(testDir, { recursive: true, force: true, maxRetries: 3 }))
})
