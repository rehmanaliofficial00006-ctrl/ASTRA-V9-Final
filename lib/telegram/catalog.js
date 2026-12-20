'use strict'

const actions = require('../v8/actions.json')
const modules = require('./modules.json')
const { extra } = require('./extras')
const hosts = {
  ytmp3: ['youtube.com','youtu.be'], ytmp4: ['youtube.com','youtu.be'],
  ig: ['instagram.com'], fb: ['facebook.com','fb.watch'], tiktok: ['tiktok.com'],
  twitter: ['x.com','twitter.com'], reddit: ['reddit.com','redd.it'],
  soundcloud: ['soundcloud.com'], pinterestdl: ['pinterest.com','pin.it'],
  vimeo: ['vimeo.com'], dailymotion: ['dailymotion.com','dai.ly'],
  threads: ['threads.net','threads.com'], twitch: ['twitch.tv'],
  bluesky: ['bsky.app'], bilibili: ['bilibili.com','b23.tv'],
  ttmp3: ['tiktok.com'], igmp3: ['instagram.com']
}
const groups = {
  ASTRA: ['menu','allmenu','help','searchcmd','totalcommands','ping','runtime','time','id'],
  Telegram: Object.keys(extra),
  Media: ['dl','ytinfo','yts', ...Object.keys(hosts)],
  AI: ['ai','translate','summary','rewrite','code','quiz'],
  Tools: ['weather','qr'], Maths: ['calc']
}
const aliases = new Map(Object.entries({
  chatid:'id', start:'menu', category:'menu', listmenu:'menu', commands:'allmenu', findcmd:'searchcmd',
  play:'ytmp3', song:'ytmp3', yta:'ytmp3', ytaudio:'ytmp3', ytv:'ytmp4', ytvideo:'ytmp4',
  video:'ytmp4', yt:'ytmp4', instagram:'ig', igdl:'ig', reels:'ig', facebook:'fb', fbdl:'fb',
  tt:'tiktok', ttdl:'tiktok', xdl:'twitter', scdl:'soundcloud', pindl:'pinterestdl',
  alive:'runtime', gpt:'ai', calculator:'calc', download:'dl', play2:'ytmp3', ytplay:'ytmp3',
  ytsearch:'yts', youtube:'ytmp4', insta:'ig', tiktokmp3:'ttmp3', mp3:'tomp3', audio:'ytmp3',
  img2png:'topng', img2jpg:'tojpg', prayertime:'prayer', aiimage:'txt2img2', imagine:'txt2img2',
  aliases:'allmenu', stickerimage:'toimg', invert:'negate', grayscale:'gray', greyscale:'gray',
  instagramdl:'ig', music:'ytmp3', songdl:'ytmp3', sudoku:'sdk', translateai:'translate',
  qrgen:'qr', qrcode:'qr', saveme:'save', reminder:'remind', imgpdf:'img2pdf',
  text2pdf:'pdf', teks2pdf:'pdf', txtfile:'textfile', cmdlist:'allmenu'
}))
const routes = new Map()
const names = new Set(Object.values(groups).flat())
const base = {
  weather: require('../../plugins/tools/weather'), calc: require('../../plugins/tools/calc'),
  ai: require('../../plugins/ai/astrai'), code: require('../../plugins/ai/astracode'),
  translate: require('../../plugins/ai/astratranslate'), summary: require('../../plugins/ai/astrasummary'),
  rewrite: require('../../plugins/ai/astrarewrite'), quiz: require('../../plugins/ai/astraquiz')
}
for (const [name, plugin] of Object.entries(base)) {
  routes.set(name, { plugin, trigger: name, direct: true })
  for (const alias of plugin.command) if (!names.has(alias)) aliases.set(alias, name)
}

// Only reviewed modules can run. Never fall through to the WhatsApp dispatcher.
const excluded = new Set('qrwa cekssl cekweb dns casino judi korupsi rank transfer vigenere gamemenu35 terima tolak bagiuang setmoviesite'.split(' '))
const restricted = p => p && (p.owner || p.premium || p.group || p.admin || p.botAdmin || p.private || p.hook)
function groupFor(folder, file) {
  if (file === 'web-extra') return 'Search'
  if (/^math/.test(file)) return 'Maths'
  if (/^conv_/.test(file)) return 'Convert'
  if (/^(fancy|textkit|txt_|encoders)/.test(file)) return 'Text'
  if (folder === 'fun' && file.startsWith('ely-cek')) return 'Meters'
  if (folder === 'fun' && file.startsWith('ely-q')) return 'Quotes'
  if (folder === 'tools' && file.startsWith('ely-')) return 'Utilities'
  if (folder === 'tools' && ['filter','compress','resize'].includes(file)) return 'Image'
  return ({ ai:'AI', rpg:'RPG', rich:'Apps' })[folder] || folder[0].toUpperCase() + folder.slice(1)
}
// Local implementations present in multi-command plugins but shadowed by WhatsApp engines.
const additional = {
  'audio/audiofx.js':['bass','nightcore','reverb','echo','robot','tremolo','pitch','tovn'],
  'image/imgfx.js':['blur'], 'image/imgfx2.js':['cyberpunk','meme'],
  'image/colorkit.js':['warna','kalender'], 'tools/mathplus.js':['matriks'],
  'tools/smartkit.js':['ringkas','jamdunia'], 'tools/devkit.js':['kontras'],
  'rpg/rpg-core.js':['shop','buy','sell','craft','claim','inv','cook','bank']
}
for (const [folder, files] of Object.entries(modules)) {
  for (const file of files) {
    const relative = folder + '/' + file + '.js'
    const plugin = require('../../plugins/' + relative)
    if (restricted(plugin) || typeof plugin.run !== 'function') continue
    const category = groupFor(folder, file)
    const mapping = plugin.routes || actions[relative]
    const triggers = [].concat(plugin.command)
    triggers.push(...(additional[relative] || []))
    const buckets = new Map()
    for (const n of triggers) {
      if (!/^[a-z0-9_-]+$/i.test(n) || n.startsWith('v7') || excluded.has(n) || restricted(plugin.hints?.[n])) continue
      if (names.has(n) || aliases.has(n)) continue
      const key = mapping ? (Object.hasOwn(mapping,n) ? mapping[n] : n) : triggers[0]
      if (file === 'web-extra' && !['lirik','doa','wikiid','applemusicsearch','webtoonsearch','jobstreetsearch','kamus','douyinsearch'].includes(key)) continue
      if (excluded.has(key) || restricted(plugin.hints?.[key])) continue
      if (!buckets.has(key)) buckets.set(key, [])
      buckets.get(key).push(n)
    }
    for (const [key, list] of buckets) {
      const name = list.includes(key) ? key : list[0]
      names.add(name)
      ;(groups[category] ||= []).push(name)
      for (const trigger of list) {
        routes.set(trigger, { plugin, trigger, relative, category })
        if (trigger !== name) aliases.set(trigger, name)
      }
    }
  }
}
for (const list of Object.values(groups)) list.sort()
const commands = Object.values(groups).flat()
const resolve = input => {
  const word = input.toLowerCase().replace(/^[./]/,'')
  const name = aliases.get(word) || word
  if (names.has(name)) return { name, route: routes.get(word) || routes.get(name) }
}
const dotList = list => list.map(n => '.' + n).join('  ·  ')
const index = Object.entries(groups).map(([title,list]) => '.menu ' + title.toLowerCase() + '  ·  ' + list.length).join('\n')
const full = Object.entries(groups).map(([title,list]) => title + '  •  ' + list.length + '\n' + dotList(list)).join('\n\n')
const hints = {
  dl:'<supported public media URL>', ytinfo:'<YouTube URL>', menu:'[category]', searchcmd:'<keyword>', help:'<command>', qr:'<text>', yts:'<keywords>',
  ytmp3:'<YouTube URL or title>', ytmp4:'<YouTube URL or title>'
}
function describe(input) {
  const found = resolve(input)
  if (!found) return 'Command nahi mila. .searchcmd ' + input.slice(0,50)
  const { name,route } = found
  const p = route?.plugin
  const info = p?.hints?.[name]
  const usage = extra[name]?.usage ?? hints[name] ?? (hosts[name] ? '<public URL>' : info?.usage || p?.usages?.[name] || p?.usage || '')
  const other = [...aliases].filter(([,v]) => v === name).map(([k]) => k)
  return ['.' + name + ' ' + usage.replace(/^\.\S+\s*/,''), extra[name]?.desc || info?.desc || p?.descs?.[name] || p?.desc,
    info?.needs && 'Reply to ' + info.needs, other.length ? 'Aliases • ' + dotList(other) : ''].filter(Boolean).join('\n')
}
function listing(query) {
  const q = query.toLowerCase().replace(/^[./]/,'')
  const group = Object.keys(groups).find(k => k.toLowerCase() === q)
  if (group) return group + '  •  ' + groups[group].length + '\n\n' + dotList(groups[group]) + '\n\n.help <command>'
  return search(q)
}
function search(q) {
  q = q.toLowerCase().replace(/^[./]/,'')
  if (!q) return 'Misaal • .searchcmd photo'
  const results = [...new Set([...commands,...aliases.keys()].filter(k => k.includes(q)).map(k => aliases.get(k) || k))]
  if (!results.length) return 'Koi command nahi mila. .menu se category dekhein.'
  return results.length + ' results\n' + dotList(results.slice(0,60)) + (results.length > 60 ? '\nPehle 60 results • more specific keyword dein.' : '')
}
module.exports = { groups, hosts, commands, aliases, routes, resolve, index, full, describe, listing, search }
