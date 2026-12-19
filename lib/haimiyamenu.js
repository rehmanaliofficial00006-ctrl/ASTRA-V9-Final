// cr: Abdul MD
// lib/haimiyamenu.js — Clean Sequenced Text Menu UI (Abdul MD — Roman Urdu & English)
'use strict'

const { SC, sc, tree, folder, hexList } = require('./fonts.js')
const menuTree = require('./menutree.js')
// The legacy and v8 handlers share the same heading and row formatter.
function header({ botname, versi, name, status, total, categories, desc, bio, caption }) {
  return [
    `🤖 *${botname}* · v${versi}`,
    ...new Set([desc, bio, caption].filter(Boolean)),
    `👤 ${name} · ${status}`,
    `*${total} commands* · ${categories} categories`,
  ].join('\n')
}

const section = menuTree.renderTreeSection
const sectionClassic = (id, commands, prefix) => section(id, commands, prefix, { style: 'classic' })

const EXTRA = { converter: '🔁', information: '📋', info: 'ℹ️', linode: '☁️', vps: '🖧', other: '🎲', survival: '🏕️', system: '⚙️', random: '🎲', main: '🏠', menfess: '💌', clan: '🛡️', crypto: '🪙', economy: '💰', github: '🐙', freefire: '🔥', genshin: '🌌', minecraft: '⛏️', mobilelegends: '🗡️', catur: '♟️', blackjack: '🃏', ceme: '🎴', gaple: '🁢', ludo: '🎲', monopoli: '🎩', mafia: '🕶️', ninja: '🥷', esport: '🏆', kampus: '🎓', koboy: '🤠', canvas: '🖌️', ephoto: '🌈', jpm: '📣', gacha: '🎰', dam: '⚫', bajaklaut: '🏴‍☠️', rich: '✨', islam: '🕌', tools: '🧰', fun: '🎉', movies: '🍿', shayari: '🥀', study: '📚', lifestyle: '💪' }
const POOL = ['🌟', '🔔', '🧩', '🚀', '🎯', '🪄', '🧿', '🦋', '🌙', '🍀', '🎈', '🪐', '🎁', '✨']

function iconFor(cat, taken = new Set()) {
  let meta = ''
  try { meta = require('./categories.js').known(cat) ? require('./categories.js').iconOf(cat) : '' } catch {}
  const key = String(cat).toLowerCase()
  let ic = meta || EXTRA[key] || EXTRA[Object.keys(EXTRA).find((k) => key.includes(k)) || ''] || ''
  if (!ic || taken.has(ic)) {
    let h = 0
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0
    ic = ''
    for (let i = 0; i < POOL.length; i++) {
      const c = POOL[(h + i) % POOL.length]
      if (!taken.has(c)) { ic = c; break }
    }
    ic = ic || '✨'
  }
  taken.add(ic)
  return ic
}

const ucapan = () => {
  const h = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', hour12: false }), 10)
  return h < 5 ? '🌙 Shab Bakhair' : h < 12 ? '🌅 Subah Bakhair' : h < 17 ? '☀️ Din Bakhair' : h < 20 ? '🌤️ Shaam Bakhair' : '🌙 Shab Bakhair'
}

const footer = () => {
  try {
    const live = require('./botcustom.js').getLive()
    return live.footer || `© ${live.botname} • Roman Urdu & English Edition`
  } catch {}
  return `© ${global.botname || 'Abdul MD'} • Roman Urdu & English Edition`
}

const _exports = {
  iconFor, sc, SC, tree, folder, hexList, header, section, sectionClassic,
  ucapan, footer,
  getMenuStyle: menuTree.getMenuStyle, setMenuStyle: menuTree.setMenuStyle
}
Object.defineProperty(_exports, 'menuStyle', {
  enumerable: true,
  get() { return menuTree.getMenuStyle() },
  set(v) { menuTree.setMenuStyle(v, false) }
})
module.exports = _exports
