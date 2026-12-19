// cr: Abdul MD
// lib/adapter/e10.js — Elysia Assistant V5 se laaye gaye feature. Code asli lib/elysia/ mein utha ke rakha gaya hai (ESM),
// yahan sirf bridge hai: generic loader (lib/adapter/loader.js) + Elysia ka database ek baar init karta hai.
'use strict'
const path = require('path')
const { pathToFileURL } = require('url')
const makeAdapter = require('./loader.js')

const ROOT = path.join(__dirname, '..', '..')
const url = (rel) => pathToFileURL(path.join(ROOT, rel)).href
const base = makeAdapter('elysia', 11)

let ready = null
function init() {
  if (!ready) {
    ready = (async () => {
      try {
        if (!global.__hmOwners) global.__hmOwners = () => { try { return require('../owners.js').all() } catch { return [] } }
        global.namebot = global.namebot || global.namaBot || 'Abdul MD'
        const dbm = await import(url('lib/elysia/src/lib/data/database.js'))
        let ok = true
        try { dbm.getDatabase() } catch { ok = false }
        if (!ok) await dbm.initDatabase(path.join(process.env.DATA_DIR || path.join(ROOT, 'database'), 'elysia'))
      } catch (e) {
        console.log('[ELYSIA] init warning:', e.message)
      }
    })()
  }
  return ready
}
const load = (rel) => init().then(() => import(url('lib/elysia/plugins/' + rel + '.js')))

module.exports = { plugin: (rel, meta) => base.plugin(rel, meta, () => load(rel)), load, init }
