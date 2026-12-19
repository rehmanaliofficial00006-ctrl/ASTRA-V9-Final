'use strict'
const { STYLES, keys, find, format, glyphs } = require('../../lib/typefaces')
const { getQuotedText } = require('../../lib/utils')
const gallery = [
  'font',
  'fancy',
  'gayatulisan',
  'styleteks',
  'fancytext',
  'gaya',
  'tulisan',
  'fontstyle',
  'styletext',
  'textstyle',
  'semuagaya',
]
const shortcuts = {
  fontbold: 'bold',
  fontitalic: 'italic',
  fontbolditalic: 'bolditalic',
  fontsans: 'sansbold',
  fontmono: 'mono',
  fontbubble: 'bubble',
  fontscript: 'boldscript',
  fontdouble: 'doublestruck',
  fontfraktur: 'boldfraktur',
  fontwide: 'fullwidth',
  smallcaps: 'smallcaps',
  fancyunderline: 'garisbawah',
  underline: 'garisbawah',
  leetspeak: 'leet',
  zalgostyle: 'zalgo',
}
for (const id of keys.slice(keys.indexOf('script'))) shortcuts[id] = id
const bold = ['boldtext', 'tebalteks']
const command = [...gallery, ...Object.keys(shortcuts), ...bold]
const routes = Object.fromEntries(
  command.map((n) => [n, shortcuts[n] || (bold.includes(n) ? 'boldtext' : 'font')]),
)
const hints = Object.fromEntries(
  command.map((n) => [
    n,
    {
      desc: shortcuts[n]
        ? 'Unicode · ' + STYLES[shortcuts[n]][0]
        : bold.includes(n)
          ? 'Four bold and display styles'
          : 'Choose a style or preview your text',
      usage: gallery.includes(n) ? '[style |] <text>' : '<text>',
      example: gallery.includes(n) ? 'Pearl | Abdul MD' : 'Abdul MD',
    },
  ]),
)

function preview(ids, text, prefix) {
  const seen = new Set()
  const rows = []
  for (const id of ids) {
    const sample = format(id, text)
    if (seen.has(sample)) continue
    seen.add(sample)
    rows.push('*' + String(keys.indexOf(id) + 1).padStart(2, '0') + '  ' + STYLES[id][0] + '*\n' + sample)
  }
  return ['✦  *Abdul MD*   /   ᴛʏᴘᴇ', '_' + prefix + 'font Pearl | Abdul MD_', ...rows].join('\n\n')
}
module.exports = {
  name: 'font',
  command,
  routes,
  hints,
  plain: true,
  verbatim: true,
  category: 'tools',
  emoji: '✦',
  desc: 'Unicode lettering and signatures',
  usage: '[style |] <text>',
  async run({ msg, command, body, text = '', prefix = '.', reply }) {
    const quoted = () => (msg?.message ? getQuotedText(msg) : '')
    let raw = (body ? body.trim().replace(/^\S+\s*/, '') : text).trim()
    let style = shortcuts[command]
    const split = raw.indexOf('|')
    if (gallery.includes(command) && split >= 0) {
      style = find(raw.slice(0, split))
      if (!style) return reply('Style nahi mila. ' + prefix + 'font list')
      raw = raw.slice(split + 1).trim()
      if (!raw && !quoted()) return reply(prefix + 'font Pearl | Abdul MD')
    }
    if (!raw) raw = quoted().trim()
    if (raw.length > 2000 || glyphs(raw).length > 500) return reply('Text bohot lamba hai (max 500).')
    if (style) return reply(raw ? format(style, raw) : prefix + command + ' Abdul MD')
    if (bold.includes(command))
      return reply(preview(['sansbold', 'bold', 'mono', 'bolditalic'], raw || 'Abdul MD', prefix))
    const list = !raw || /^(list|help)$/i.test(raw)
    const sample = list ? 'Abdul MD' : raw
    const all = list || command === 'semuagaya'
    const ids = all
      ? keys
      : [
          'pearl',
          'lunar',
          'crest',
          'prism',
          'orbit',
          'meadow',
          'bold',
          'italic',
          'bolditalic',
          'sansbold',
          'mono',
          'bubble',
          'smallcaps',
        ]
    if (sample.length > (all ? 60 : 400))
      return reply('Chhota sample likhein ya ek style chunein. ' + prefix + 'font Pearl | Abdul MD')
    return reply(preview(ids, sample, prefix) + (all ? '' : '\n\n' + prefix + 'font list'))
  },
}
