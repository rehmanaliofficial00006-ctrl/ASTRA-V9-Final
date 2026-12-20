'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { atomicWriteSync, resolveDataPath } = require('../atomic')
const secret = require('../secret')
const { selectedChat } = require('./scope')

const sessionFile = () => resolveDataPath('.astra-private', 'telegram.session')

// Publish the complete encrypted file without replacing a concurrent QR or CLI login.
function saveNewSession(file, serialized) {
  if (!serialized || settings().error) throw Error('Session unavailable')
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 })
  const tmp = file + '.' + require('node:crypto').randomUUID() + '.tmp'
  fs.writeFileSync(tmp, secret.encrypt(serialized), { mode: 0o600, flag: 'wx' })
  try { fs.linkSync(tmp, file) } finally { fs.rmSync(tmp, { force: true }) }
}

function settings() {
  const apiId = Number(process.env.TELEGRAM_API_ID)
  const apiHash = String(process.env.TELEGRAM_API_HASH || '').trim()
  if (!Number.isInteger(apiId) || apiId <= 0 || apiId > 2147483647 || !/^[a-f0-9]{32}$/i.test(apiHash))
    return { error: 'Railway Variables mein TELEGRAM_API_ID aur TELEGRAM_API_HASH set karein.' }
  if ((process.env.HM_SECRET || '').trim().length < 32)
    return { error: 'Session encryption ke liye HM_SECRET set karein (32+ random characters).' }
  return { apiId, apiHash }
}

function makeClient(session, { apiId, apiHash }) {
  const { TelegramClient } = require('telegram')
  const { StringSession } = require('telegram/sessions')
  const client = new TelegramClient(new StringSession(session), apiId, apiHash, {
    deviceModel: 'ASTRA MD', appVersion: require('../../package.json').version,
    connectionRetries: 4, requestRetries: 3, autoReconnect: true
  })
  client.setLogLevel('none')
  return client
}

function createDevice({ file = sessionFile(), connect = makeClient } = {}) {
  let current
  let notice = ''
  const saved = () => fs.existsSync(file)

  function status(sid) {
    const a = current
    const configError = settings().error
    if (!a) return {
      state: configError ? 'disabled' : saved() ? 'offline' : 'idle',
      notice: configError || notice, saved: saved()
    }
    if (a.sid && a.sid !== sid) return { state: 'busy' }
    return {
      state: a.state, name: a.name, saved: saved(),
      chat: a.state === 'linked' ? selectedChat(a.self) : undefined,
      qr: a.state === 'scan' && Date.now() < a.expires ? a.qr : undefined
    }
  }

  function close(a) {
    if (current === a) current = undefined
    clearTimeout(a.timer)
    clearInterval(a.health)
    a.password?.('')
    a.password = a.qr = undefined
    a.client.destroy().catch(() => {})
  }

  function failed(a, error) {
    if (current !== a) return
    close(a)
    if (['SESSION_REVOKED', 'SESSION_EXPIRED', 'AUTH_KEY_UNREGISTERED'].includes(error?.errorMessage) && !a.sid) {
      try { fs.rmSync(file, { force: true }) } catch {}
      notice = 'Telegram session expire ho gaya. Dobara link karein.'
    } else {
      notice = a.state === 'saving' ? 'Session save nahi hua. Telegram Devices se ASTRA remove karein aur volume permissions check karein.'
        : error?.errorMessage === 'API_ID_INVALID' ? 'Telegram API ID aur hash check karein.'
        : a.state === 'verifying' ? 'Telegram verification fail hui. Dobara QR scan karein.'
        : 'Telegram connect nahi hua. Network aur API settings check karke retry karein.'
    }
  }

  async function run(a, keys) {
    const client = a.client
    await client.connect()
    if (current !== a) return client.destroy()
    if (a.sid) {
      await client.signInUserWithQrCode(keys, {
        qrCode: async ({ token, expires }) => {
          if (current !== a) throw Error('Cancelled')
          const qr = await require('qrcode').toDataURL('tg://login?token=' + token.toString('base64url'), { width: 320 })
          if (current === a) Object.assign(a, { qr, expires: expires * 1000, state: 'scan' })
        },
        password: () => new Promise(resolve => {
          if (current !== a) return resolve('')
          Object.assign(a, { password: resolve, state: 'password', qr: undefined })
        }),
        onError: () => true
      })
    }
    if (current !== a) return
    const me = await client.getMe()
    if (current !== a) return
    if (!me?.id || me.bot) throw Error('Personal account required')
    const { NewMessage } = require('telegram/events')
    const { handler } = require('./commands')
    const active = () => current === a && a.state === 'linked'
    const onMessage = handler(client, me, active)
    client.addEventHandler(onMessage, new NewMessage({ forwards: false }))
    a.state = 'saving'
    const serialized = client.session.save()
    if (!serialized || settings().error) throw Error('Session unavailable')
    if (a.session !== serialized) {
      if (a.sid) saveNewSession(file, serialized)
      else atomicWriteSync(file, secret.encrypt(serialized), { mode: 0o600, flag: 'wx' })
    }
    clearTimeout(a.timer)
    Object.assign(a, { sid: undefined, session: undefined, qr: undefined, name: me.firstName, self: String(me.id), state: 'linked' })
    // Recheck authorization after remote device removal, even on a quiet account.
    a.health = setInterval(async () => {
      if (!active() || a.checking) return
      a.checking = true
      try {
        await client.getMe()
        a.failures = 0
      } catch (err) {
        if (active() && (err.code === 401 || ++a.failures >= 3)) failed(a, err)
      } finally { a.checking = false }
    }, 90000)
    a.health.unref()
  }

  function start(sid) {
    const keys = settings()
    if (current || keys.error) return false
    // A new link must never overwrite an existing account. Restore needs a saved session.
    if (sid ? saved() : !saved()) return false
    try {
      const data = sid ? '' : fs.readFileSync(file, 'utf8')
      const session = data.startsWith('enc:v1:') ? secret.decrypt(data) : ''
      if (!sid && !session) throw Error('Unreadable session')
      const a = { client: connect(session, keys), state: 'connecting', session, sid, failures: 0 }
      current = a
      notice = ''
      a.timer = setTimeout(() => failed(a), sid ? 180000 : 60000)
      a.timer.unref()
      run(a, keys).catch(err => failed(a, err))
      return true
    } catch {
      notice = 'Telegram start nahi hua. HM_SECRET aur installed packages check karein.'
      return false
    }
  }

  function cancel(sid) {
    if (!sid || current?.sid !== sid) return false
    close(current)
    return true
  }

  async function action(sid, op, password) {
    const a = current
    if (op === 'link') return start(sid)
    if (op === 'retry') return start()
    if (op === 'cancel') return cancel(sid)
    if (op === 'verify' && sid && a?.sid === sid && a.password && typeof password === 'string' && password) {
      a.state = 'verifying'
      a.password(password)
      a.password = undefined
      return true
    }
    if (op !== 'unlink' || (a && a.state !== 'linked') || !saved()) return false
    let revoked = false
    if (a) {
      const { Api } = require('telegram')
      a.state = 'disconnecting'
      try {
        await Promise.race([
          a.client.invoke(new Api.auth.LogOut()).then(() => { revoked = true }),
          new Promise(resolve => setTimeout(resolve, 8000).unref())
        ])
      } catch {}
      close(a)
    }
    fs.rmSync(file, { force: true })
    notice = revoked ? 'Telegram unlink ho gaya.' : 'Local session removed. Telegram Settings → Devices mein ASTRA session bhi terminate karein.'
    return true
  }

  return { status, action, cancel, restore: () => start(), stop: () => { if (current) close(current) } }
}

module.exports = { settings, makeClient, sessionFile, saveNewSession, createDevice, ...createDevice() }
