'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { resolveDbPath, writeJsonSync } = require('../atomic')
const file = resolveDbPath('preferences-v8.json')
const key = (jid) =>
  require('node:crypto').createHash('sha256').update(String(jid).replace(/:\d+@/, '@')).digest('hex')
function valid(d) {
  return (
    d?.schema === 1 &&
    ['defaults', 'users', 'groups'].every((k) => d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]))
  )
}
function load() {
  for (const f of [file, file + '.bak']) {
    if (!fs.existsSync(f)) continue
    try {
      const d = JSON.parse(fs.readFileSync(f, 'utf8'))
      if (valid(d)) return d
    } catch {}
    fs.renameSync(f, f + '.damaged-' + Date.now())
  }
  return { schema: 1, defaults: {}, users: {}, groups: {} }
}
const data = load()
let timer,
  dirty = false
function flush() {
  clearTimeout(timer)
  timer = null
  if (!dirty) return
  writeJsonSync(file, data)
  writeJsonSync(file + '.bak', data)
  dirty = false
}
function save(now = false) {
  dirty = true
  if (now) return flush()
  if (!timer)
    timer = setTimeout(() => {
      try {
        flush()
      } catch {
        console.warn('[Abdul MD] Preference save failed')
        save()
      }
    }, 1500).unref()
}
require('../exit-flush')(flush)
function recordFor(collection, id) {
  const k = key(id)
  let row = collection[k]
  if (!row || typeof row !== 'object' || Array.isArray(row)) row = collection[k] = {}
  if (row.theme != null && (!Number.isInteger(row.theme) || row.theme < 1 || row.theme > 10))
    delete row.theme
  if (row.recent != null && !Array.isArray(row.recent)) delete row.recent
  return row
}
const user = (id) => recordFor(data.users, id)
const group = (id) => recordFor(data.groups, id)
const language = (id, from) =>
  data.users[key(id)]?.lang ||
  data.groups[key(from)]?.lang ||
  (require('../i18n').getUserLang(id) === 'en' ? 'en' : data.defaults.lang || 'roman')
const privateNames = new Set(
  'fav favorite addfav delfav unfav favorites favlist clearfav recent recentcommands clearrecent mostused mystats cmdhistory'.split(
    ' ',
  ),
)
function record(id, name) {
  if (!id || !name || privateNames.has(name) || !/^\S{1,96}$/u.test(name)) return
  const u = user(id)
  u.recent = [name, ...(u.recent || []).filter((n) => n !== name)].slice(0, 40)
  save()
}
const active = new Map()
function throttle(id, cmd, msg, now = Date.now()) {
  const k = key(id)
  let a = active.get(k)
  if (!a || now - a.start >= 60000) a = { start: now, n: 0, seen: new Set(), last: new Map() }
  active.delete(k)
  active.set(k, a)
  if (active.size > 5000) active.delete(active.keys().next().value)
  if (msg && a.seen.has(msg)) return 'duplicate'
  if (++a.n > Math.min(1000, Math.max(1, Number(process.env.MD_REQUESTS_PER_MIN) || 45))) return 'limit'
  if (msg) a.seen.add(msg)
  if (now - (a.last.get(cmd) ?? -Infinity) < cooldown()) return 'limit'
  a.last.set(cmd, now)
}
const cooldown = () => Math.max(0, Math.min(60000, Number(process.env.MD_COOLDOWN_MS ?? 750) || 0))
function cleanup() {
  const dir = path.join(__dirname, '../../tmp')
  let n = 0
  if (fs.existsSync(dir))
    for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!f.isFile() || !/^(ffm-|ffmp|md8-)/.test(f.name)) continue
      const dest = path.join(dir, f.name)
      try {
        if (Date.now() - fs.lstatSync(dest).mtimeMs > 3600000) {
          fs.unlinkSync(dest)
          n++
        }
      } catch {}
    }
  for (const [k, v] of active) if (Date.now() - v.start > 60000) active.delete(k)
  return n
}
const job = setInterval(() => {
  try {
    cleanup()
  } catch {}
}, 900000).unref()
module.exports = {
  data,
  user,
  group,
  save,
  flush,
  valid,
  language,
  record,
  privateNames,
  throttle,
  cooldown,
  cleanup,
  active,
  key,
  job,
}
