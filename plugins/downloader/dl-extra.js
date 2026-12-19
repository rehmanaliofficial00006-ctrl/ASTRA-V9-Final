// cr: Abdul MD
const axios = require('axios')
const zt = require("../../lib/adapter/zt.js")

const H = { 'User-Agent': zt.UA }
const fail = (m) => Object.assign(new Error(m), { userMessage: m })
const cmds = {
  videy: async ({ sock, from, msg }, q) => {
    const id = (q.match(/[?&]id=([\w-]+)/) || q.match(/videy\.co\/(?:v\/)?([\w-]+)/) || q.match(/^([\w-]{6,})$/) || [])[1]
    if (!id) throw fail('Link Videy valid nahi hai. Example: https://videy.co/v?id=XXXXXXXX')
    return zt.sendUrl(sock, from, msg, `https://cdn.videy.co/${id}.mp4`, { kind: 'video', filename: `videy-${id}.mp4`, caption: zt.caption('VIDEY', [['ID', id]]) })
  },
  bypass: async ({ reply }, url) => {
    if (!/^https?:\/\//i.test(url)) throw fail('Link zaroori diawali http(s)://')
    const HD = { ...H, accept: '*/*', Referer: 'https://bypass-links.com/' }
    const t = (await axios.get('https://bypass-links.com/api/token', { headers: HD, timeout: 20000 })).data?.token
    if (!t) throw fail('Token bypass nahi mila.')
    const r = (await axios.post('https://bypass-links.com/api/bypass', { url, bypass_token: t }, { headers: { ...HD, 'content-type': 'application/json' }, timeout: 30000 })).data
    if (!r) throw fail('Maujood nahi hai respon se server bypass.')
    const rows = Object.entries(r).map(([k, v]) => `▬ *${k}:* ${typeof v === 'object' ? '```' + JSON.stringify(v) + '```' : v}`)
    return reply(`🔓 *BYPASS LINK*\n\n${rows.join('\n')}`)
  }
}
const ALIAS = { videydl: 'videy', bypasslink: 'bypass', unlocklink: 'bypass' }
const DESC = { videy: 'Download video Videy', bypass: 'Bypass link' }
const USE = { videy: '<link / id>', bypass: '<link>' }

module.exports = {
  name: 'dl-extra',
  command: ["bypasslink", "unlocklink", "videy", "videydl"],
  routes: ALIAS,
  category: 'downloader',
  emoji: '📥',
  desc: 'Videy download and link bypass',
  usage: '<link>',
  run: async (ctx) => {
    const { msg, args, command, prefix, reply } = ctx
    const key = ALIAS[command] || command
    const q = zt.input(msg, args)
    if (!q) return reply(`📥 *${(DESC[key] || key).toUpperCase()}*\n\nMisaal: ${prefix}${command} ${USE[key] || ''}`)
    await reply('⏳ Processing...')
    try { return await cmds[key](ctx, q) } catch (e) { return reply('❌ ' + (e.userMessage || `Nakaam: ${e.message}`)) }
  }
}
