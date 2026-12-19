/**
 * © Kureza MD — Haimiya MD V1
 * Penyimpan pesan masuk + nama perintah .vv/.rvo (diambil dari Haimiya MD: lib/viewonce.js)
 *
 *  - remember/getStored : pembungkus tipis ke lib/viewonce.cjs (engine Haimiya MD)
 *  - vvName/setVvName: nama perintah tambahan yang bisa diganti owner lewat .setvvcmd
 */
'use strict'

const fs = require('fs')
const path = require('path')

const FILE = path.join(__dirname, 'database', 'vvcmd.json')
const BUILTIN = ['rvo', 'readviewonce', 'bukavo', 'vv', 'vo', 'viewonce', 'liatvo', 'openvo', 'readvo', 'rvo2']

// ───────── message store: dipindah ke lib/viewonce.cjs (tetap tersedia di sini demi kompatibilitas) ─────────
const engine = () => require('./viewonce.cjs')
const remember = (msg) => engine().rememberWAMessage(msg)
const getStored = (key) => engine().getStoredWAMessage(key)

// ───────── nama perintah (.setvvcmd) ─────────
let custom = null
const load = () => {
  if (custom !== null) return custom
  try { custom = String(JSON.parse(fs.readFileSync(FILE, 'utf8')).name || '') } catch { custom = '' }
  return custom
}
const vvName = () => load()
function setVvName(name) {
  custom = String(name || '').toLowerCase()
  try {
    fs.mkdirSync(path.dirname(FILE), { recursive: true })
    fs.writeFileSync(FILE, JSON.stringify({ name: custom }, null, 2))
  } catch (e) { console.error('[vvstore] gagal simpan:', e.message) }
}
const commands = () => {
  const c = load()
  return c && !BUILTIN.includes(c) ? [...BUILTIN, c] : [...BUILTIN]
}

module.exports = { remember, getStored, vvName, setVvName, commands, BUILTIN }
