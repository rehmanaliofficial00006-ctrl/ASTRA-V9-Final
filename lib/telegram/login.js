'use strict'

// Run interactively on the same host and persistent volume as ASTRA.
// Phone, login code and 2FA are never CLI arguments, environment variables or HTTP fields.
const fs = require('node:fs')
const { createInterface } = require('node:readline/promises')
const { Writable } = require('node:stream')

async function hidden(prompt) {
  const sink = new Writable({ write(_buf, _enc, done) { done() } })
  const rl = createInterface({ input: process.stdin, output: sink, terminal: true, historySize: 0 })
  const abort = new AbortController()
  const cancel = () => abort.abort()
  const timer = setTimeout(cancel, 120000)
  rl.once('SIGINT', cancel)
  rl.once('close', cancel)
  try {
    process.stdout.write(prompt + ' (hidden) > ')
    return await rl.question('', { signal: abort.signal })
  } finally {
    clearTimeout(timer)
    rl.close()
    process.stdin.pause()
    process.stdout.write('\n')
  }
}

async function login({ ask, report, device }) {
  const keys = device.settings()
  if (keys.error) return report(keys.error)
  const file = device.sessionFile()
  if (fs.existsSync(file)) return report('Session already saved. Use Reconnect or Unlink in Admin → Pairing.')
  const phone = (await ask('Your Telegram number with country code, e.g. +92…')).trim()
  if (!/^\+[1-9]\d{6,14}$/.test(phone)) return report('Enter a number in international format starting with +.')
  const client = device.makeClient('', keys)
  let signedIn = false
  let stored = false
  try {
    await client.connect()
    const user = await client.signInUser(keys, {
      phoneNumber: phone,
      phoneCode: async () => (await ask('Telegram login code')).trim(),
      password: () => ask('Telegram two-step password'),
      onError: async error => { throw error }
    })
    signedIn = true
    if (!user?.id || user.bot) throw Error('Personal account required')
    device.saveNewSession(file, client.session.save())
    stored = true
    report('Session saved. Use Admin → Pairing → Refresh → Reconnect, or restart ASTRA.')
    report('For Saved Messages set TELEGRAM_CHAT_ID=me. For another chat use its signed numeric ID.')
    if ((await ask('Show names and IDs of up to 30 recent chats here? [y/N]')).trim().toLowerCase() === 'y') {
      const chats = await client.getDialogs({ limit: 30 })
      for (const chat of chats) {
        if (chat.entity?.broadcast || !chat.id) continue
        const title = String(chat.title || chat.name || '').replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, ' ').slice(0, 100)
        report(String(chat.id) + '  ' + title)
      }
    }
    return true
  } catch (error) {
    if (stored) {
      report('Session saved. Chat listing skipped or unavailable.')
      return true
    }
    if (signedIn) {
      try { await client.invoke(new (require('telegram').Api.auth.LogOut)()) } catch {}
      return report('Session save failed. Check Telegram Devices and volume permissions.')
    }
    if (error.seconds || /^FLOOD/.test(error.errorMessage || '')) {
      const wait = Number.isSafeInteger(error.seconds) && error.seconds > 0 ? ' Wait at least ' + error.seconds + ' seconds.' : ' Try later.'
      return report('Telegram rate limit.' + wait)
    }
    return report('Login incomplete. Check your API settings, number, login code and two-step password.')
  } finally {
    await client.destroy().catch(() => {})
  }
}

async function main() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    console.error('Use a private interactive terminal on the ASTRA host. Piped input is disabled.')
    return false
  }
  return login({ ask: hidden, report: line => console.log(line), device: require('./device') })
}

if (require.main === module) {
  main().then(ok => process.exit(ok ? 0 : 1), () => {
    console.error('Login cancelled or unavailable.')
    process.exit(1)
  })
}

module.exports = { login }
