// cr: Abdul MD
// Bohot plugin Abdul MD read karein/likhein seedha ke global.db.data.users/chats/settings (gaya base).
// Abdul MD khud ke paas hai System database khud (lib/haimiya-database dkk), toh yahan dibikinkan
// "global.db" Version halka jo kompatibel, save hota hai Separate taake nahi bentrok ke sath data asli Abdul MD.
'use strict'
const fs = require('fs')
const { resolveDbPath, writeJsonSync } = require('../atomic')
const FILE = resolveDbPath('haimiya2', 'db.json')

function load() {
  try {
    return JSON.parse(fs.readFileSync(FILE, 'utf8'))
  } catch {
    return { users: {}, chats: {}, settings: {}, cap: {} }
  }
}
// Other packs replace global.db. Keep this pack's data and its timer independent.
let instance
function ensure() {
  if (!instance) {
    const data = load()
    for (const k of ['users', 'chats', 'settings', 'cap', 'sticker']) data[k] ??= {}
    instance = {
      __isHaimiyaShim: true,
      data,
      async read() {
        return data
      },
      async write() {
        writeJsonSync(FILE, data)
      },
    }
    setInterval(() => instance.write().catch(() => {}), 30000).unref()
  }
  global.db = instance
  return instance
}
function ensureUser(jid) {
  const db = ensure()
  if (!db.data.users[jid]) {
    db.data.users[jid] = {
      exp: 0,
      limit: 999999,
      money: 0,
      level: 0,
      warn: 0,
      banned: false,
      premium: false,
      registered: true,
      name: '',
      afk: -1,
      afkReason: '',
    }
  }
  return db.data.users[jid]
}
function ensureChat(jid) {
  const db = ensure()
  if (!db.data.chats[jid]) db.data.chats[jid] = { isBanned: false, welcome: true, sWelcome: '', sBye: '' }
  return db.data.chats[jid]
}
module.exports = { ensure, ensureUser, ensureChat }
