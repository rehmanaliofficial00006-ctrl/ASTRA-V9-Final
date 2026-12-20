'use strict'

const fs = require('node:fs/promises')
const path = require('node:path')
const { randomUUID } = require('node:crypto')
const { CustomFile } = require('telegram/client/uploads')
const banner = require('../name-banner')
const song = require('../menu-song')
const branding = require('../botcustom')
const tmp = path.resolve(__dirname, '../../tmp')

// Only explicitly selected text plugins get a Telegram context. No WA owner, socket or JID.
const plugins = {
  weather: require('../../plugins/tools/weather'),
  calc: require('../../plugins/tools/calc'),
  percent: require('../../plugins/tools/math2_percent'),
  sqrt: require('../../plugins/tools/math_sqrt'),
  factorial: require('../../plugins/tools/math_factorial'),
  gcd: require('../../plugins/tools/math_gcd'),
  lcm: require('../../plugins/tools/math_lcm'),
  pahara: require('../../plugins/tools/math_table'),
  slugify: require('../../plugins/tools/txt_slugify'),
  sortwords: require('../../plugins/tools/txt_sortwords'),
  uniqwords: require('../../plugins/tools/txt_uniqwords'),
  b64enc: require('../../plugins/tools/txt_b64enc'),
  b64dec: require('../../plugins/tools/txt_b64dec'),
  ai: require('../../plugins/ai/astrai'),
  code: require('../../plugins/ai/astracode'),
  translate: require('../../plugins/ai/astratranslate'),
  summary: require('../../plugins/ai/astrasummary'),
  rewrite: require('../../plugins/ai/astrarewrite'),
  quiz: require('../../plugins/ai/astraquiz')
}
const hosts = {
  ytmp3: ['youtube.com', 'youtu.be'], ytmp4: ['youtube.com', 'youtu.be'],
  ig: ['instagram.com'], fb: ['facebook.com', 'fb.watch'], tiktok: ['tiktok.com']
}
const groups = {
  ASTRA: ['menu', 'ping', 'runtime', 'time', 'id'],
  Media: ['yts', ...Object.keys(hosts)],
  AI: ['ai', 'translate', 'summary', 'rewrite', 'code', 'quiz'],
  Tools: ['weather', 'qr', 'slugify', 'sortwords', 'uniqwords', 'b64enc', 'b64dec'],
  Maths: ['calc', 'percent', 'sqrt', 'factorial', 'gcd', 'lcm', 'pahara']
}
const commands = Object.values(groups).flat()
const aliases = new Map(Object.entries({
  start: 'menu', help: 'menu', allmenu: 'menu', play: 'ytmp3', song: 'ytmp3',
  video: 'ytmp4', yt: 'ytmp4', instagram: 'ig', facebook: 'fb', tt: 'tiktok'
}))
for (const [name, plugin] of Object.entries(plugins)) {
  for (const alias of plugin.command) aliases.set(alias, name)
}

async function menu(me, reply, upload) {
  const { botname, ownername, menuAudio, menuWithAudio } = branding.getLive()
  const name = banner.displayName({ pushName: [me.firstName, me.lastName].filter(Boolean).join(' ') || me.username })
  const info = { botname, owner: ownername, name, total: commands.length, categories: Object.keys(groups).length }
  const caption = [
    botname + '  •  Telegram', 'Salam ' + name + '!', '━━━━━━━━━━━━━━━━━━',
    ...Object.entries(groups).map(([title, names]) => title + '\n' + names.map(n => '.' + n).join('  ·  ')),
    '━━━━━━━━━━━━━━━━━━', 'Try .calc (15+5)*2  •  .weather Lahore', '.translate Urdu|Good morning'
  ].join('\n\n')
  try { await upload(await banner.render(info), 'menu.jpg', caption) }
  catch { await reply(caption) }
  if (menuWithAudio && menuAudio === song.marker) {
    try { await upload(await fs.readFile(song.file()), 'menu.mp3') }
    catch { await reply('Menu song send nahi hua. Branding mein MP3 check karein.') }
  }
}

// GramJS reads large uploads in chunks from disk. Only accept files created in ASTRA's tmp folder.
async function uploadFile(client, peer, id, data, name, caption = '') {
  let scratch
  const filename = path.basename(name).replace(/[\r\n]/g, '').slice(-140)
  try {
    let file
    if (Buffer.isBuffer(data) && data.length < 20 * 1024 * 1024) {
      file = new CustomFile(filename, data.length, '', data)
    } else {
      if (Buffer.isBuffer(data)) {
        await fs.mkdir(tmp, { recursive: true })
        scratch = path.join(tmp, 'tg-' + randomUUID())
        await fs.writeFile(scratch, data, { flag: 'wx', mode: 0o600 })
      }
      const local = await fs.realpath(scratch || data.url)
      if (!local.startsWith(tmp + path.sep)) throw Error('Invalid media path')
      file = new CustomFile(filename, (await fs.stat(local)).size, local)
    }
    await client.sendFile(peer, { file, caption, replyTo: id, parseMode: false, workers: 2 })
  } finally {
    if (scratch) await fs.rm(scratch, { force: true })
  }
}

async function media(command, text, reply, upload) {
  const { hostIs, getUrl } = require('../downloader')
  const yt = require('../youtube')
  if (command === 'yts') {
    if (!text) return reply('Misaal • .yts Pakistan travel')
    const results = await yt.search(text, 5)
    return reply(results.map(v => '◆ ' + v.title + '\n' + v.url).join('\n\n') || 'Koi result nahi mila.')
  }
  let url = getUrl(text)
  if (!url && text && command.startsWith('yt')) url = (await yt.search(text, 1))[0]?.url
  if (!url || !hostIs(url, hosts[command])) return reply('.' + command + ' ke saath ' + hosts[command][0] + ' ka public link dein.')
  await reply('⏳ Media download ho raha hai…')
  const sink = {
    async sendMessage(_, item) {
      if (item.react) return
      const type = ['audio', 'video', 'image', 'document'].find(k => item[k])
      if (!type) throw Error('Unsupported media')
      const ext = { audio: 'mp3', video: 'mp4', image: 'jpg', document: 'bin' }[type]
      await upload(item[type], item.fileName || 'ASTRA.' + ext, item.caption)
    }
  }
  await require('../mediadl').fetchAndSend(sink, 'telegram', {}, url, { audio: command === 'ytmp3', max: 1 })
}

async function execute(command, text, me, chat, reply, upload) {
  if (command === 'menu') return menu(me, reply, upload)
  if (command === 'ping') return reply('Pong! • Telegram connected')
  if (command === 'runtime') return reply('ASTRA uptime • ' + Math.floor(process.uptime() / 60) + ' min')
  if (command === 'time') return reply(new Date().toLocaleString('en-PK', { timeZone: 'Asia/Karachi' }) + ' PKT')
  if (command === 'id') return reply('Telegram chat ID • ' + chat)
  if (command === 'qr') {
    if (!text || text.length > 700) return reply('Misaal • .qr Salam (max 700 characters)')
    return upload(await require('qrcode').toBuffer(text, { width: 512 }), 'qr.png')
  }
  if (command === 'yts' || Object.hasOwn(hosts, command)) return media(command, text, reply, upload)
  const plugin = plugins[command]
  if (!text && plugin.usage) {
    const usage = plugin.usage.replace(/^\.\w+\s*/, '')
    return reply('Istemal • .' + command + ' ' + usage)
  }
  return plugin.run({ command, prefix: '.', text, args: text.split(/\s+/), reply })
}

function handler(client, me, active) {
  const seen = new Set()
  let running = 0
  return async ({ message: m }) => {
    if (!active() || !m || m.post || m.fwdFrom || m.viaBotId || m.fromScheduled) return
    const chat = String(m.chatId)
    const self = String(me.id)
    // Saved Messages may have out=false. Never dispatch another user's message.
    if (!m.out && !(chat === self && String(m.senderId) === self)) return
    if (m.senderId != null && String(m.senderId) !== self) return
    const match = /^([./])([a-z0-9]+)(?:\s+([\s\S]*))?$/i.exec(m.message || '')
    if (!match) return
    const name = match[2].toLowerCase()
    const command = aliases.get(name) || name
    const key = chat + '/' + m.id
    if (!commands.includes(command) || seen.has(key) || running >= 3) return
    seen.add(key)
    if (seen.size > 512) seen.delete(seen.values().next().value)
    running++
    try {
      const peer = chat === self ? 'me' : await m.getInputChat() || m.peerId
      const reply = async value => {
        // Guard against output becoming a new command on another update.
        for (let part of String(value).match(/[\s\S]{1,1950}/gu) || []) {
          if (!active()) return
          if (/^[./]/.test(part)) part = '› ' + part
          await client.sendMessage(peer, { message: part, replyTo: m.id, parseMode: false, linkPreview: false })
        }
      }
      const upload = (...args) => active() && uploadFile(client, peer, m.id, ...args)
      try { await execute(command, (match[3] || '').trim(), me, chat, reply, upload) }
      catch { await reply('Command complete nahi hua. Input aur service check karke retry karein.') }
    } catch {
      // Private chat data and Telegram errors must never enter the shared bot logs.
      console.warn('[Telegram] Reply unavailable')
    } finally { running-- }
  }
}

module.exports = { handler, commands }
