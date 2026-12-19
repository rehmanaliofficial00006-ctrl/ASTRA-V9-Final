'use strict'
const { getQuotedText } = require('../../lib/utils')
const { glyphs } = require('../../lib/typefaces')
const words = (s) =>
  s
    .normalize('NFC')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(/[^\p{L}\p{N}\p{M}]+/u)
    .filter(Boolean)
    .map((w) => w.toLowerCase())
const title = (s) => s.toLowerCase().replace(/(^|[\s\-_(])(\p{L})/gu, (_, a, b) => a + b.toUpperCase())
const transforms = {
  kalimat: (s) => s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, a, b) => a + b.toUpperCase()),
  swap: (s) => [...s].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join(''),
  kapital: (s) => s.toUpperCase(),
  kecil: (s) => s.toLowerCase(),
  judul: title,
  snakecase: (s) => words(s).join('_'),
  kebabcase: (s) => words(s).join('-'),
  camelcase: (s) =>
    words(s)
      .map((w, i) => (i ? title(w) : w))
      .join(''),
}
const modes = {
  upper: 'kapital',
  lower: 'kecil',
  title: 'judul',
  camel: 'camelcase',
  snake: 'snakecase',
  kebab: 'kebabcase',
  kalimat: 'kalimat',
  swap: 'swap',
}
const routes = {
  hurufbesar: 'kapital',
  hurufkecil: 'kecil',
  titlecase: 'judul',
  hitungkata: 'wordcount',
  ginti: 'wordcount',
  dedupe: 'dedupelines',
}
const descriptions = {
  casing: 'Change case using upper, lower, title, kalimat, camel, snake, kebab or swap',
  kapital: 'Uppercase',
  kecil: 'Lowercase',
  judul: 'Title case',
  snakecase: 'snake_case',
  kebabcase: 'kebab-case',
  camelcase: 'camelCase',
  wordcount: 'Words, characters and reading time',
  urutkan: 'Sort a list',
  unique: 'Remove duplicates ignoring case',
  dedupelines: 'Remove exact duplicates',
  acakbaris: 'Shuffle a list',
  nomori: 'Number a list',
}
const command = [...Object.keys(descriptions), ...Object.keys(routes)]
const hints = Object.fromEntries(
  command.map((n) => [n, { desc: descriptions[routes[n] || n], usage: '<text>' }]),
)
hints.casing = { desc: descriptions.casing, usage: '<mode> <text>', example: 'camel Abdul MD' }
module.exports = {
  name: 'textkit',
  category: 'tools',
  emoji: '🔤',
  desc: 'Text and list tools',
  usage: '<text>',
  command,
  routes,
  hints,
  words,
  title,
  plain: true,
  verbatim: true,
  async run({ msg, command, body, text = '', prefix = '.', reply }) {
    let op = routes[command] || command
    // The router normalizes args, but list operations need the original line breaks.
    let raw = (body ? body.trim().replace(/^\S+\s*/, '') : text).trim()
    if (op === 'casing') {
      const mode = raw.split(/\s+/)[0].toLowerCase()
      if (!Object.hasOwn(modes, mode))
        return reply(prefix + 'casing ' + Object.keys(modes).join(' | ') + ' <text>')
      op = modes[mode]
      raw = raw.slice(mode.length).trim()
    }
    const desc = op === 'urutkan' && /^-z(\s|$)/.test(raw)
    if (desc) raw = raw.slice(2).trim()
    if (!raw && msg?.message) raw = getQuotedText(msg).trim()
    if (!raw) return reply('Misaal  ' + prefix + command + ' Abdul, Sara, Abdul')
    if (raw.length > 5000) return reply('Text bohot lamba hai (max 5000).')
    if (Object.hasOwn(transforms, op)) return reply(transforms[op](raw) || 'Alfaaz ya number likhein.')
    if (op === 'wordcount') {
      const count = raw.split(/\s+/).length
      return reply(
        [
          '✦  *Text Ginti*',
          'Alfaaz  ' + count,
          'Huroof  ' + glyphs(raw).length,
          'Baghair space  ' + glyphs(raw.replace(/\s/g, '')).length,
          'Lines  ' + raw.split(/\r?\n/).length,
          'Sentences  ' + (raw.match(/[^.!?۔؟\n]+[.!?۔؟]*/gu) || []).filter((s) => s.trim()).length,
          'Paragraphs  ' + raw.split(/\n\s*\n/).length,
          'Longest  ' + words(raw).reduce((a, b) => (a.length >= b.length ? a : b), ''),
          'Reading time  ~' + Math.ceil((count * 60) / 200) + ' s',
        ].join('\n'),
      )
    }
    const lines = /[\r\n]/.test(raw)
    const separator =
      command === 'dedupe' ? /[\r\n]+/ : op === 'dedupelines' ? /[\r\n,]+/ : lines ? /[\r\n]+/ : ','
    const items = raw
      .split(separator)
      .map((x) => x.trim())
      .filter(Boolean)
    if (!items.length) return reply(prefix + command + ' Ali, Sara, Ali')
    if (op === 'dedupelines') return reply([...new Set(items)].join('\n'))
    const join = (a) => a.join(lines ? '\n' : ', ')
    if (op === 'unique') {
      const seen = new Set()
      const out = items.filter((x) => {
        const key = x.normalize('NFC').toLowerCase()
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
      return reply('*Unique*  ' + items.length + ' → ' + out.length + '\n' + join(out))
    }
    if (op === 'urutkan') {
      items.sort((a, b) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }))
      return reply(join(desc ? items.reverse() : items))
    }
    if (op === 'acakbaris') {
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[items[i], items[j]] = [items[j], items[i]]
      }
      return reply(join(items))
    }
    return reply(items.map((x, i) => i + 1 + '. ' + x).join('\n'))
  },
}
