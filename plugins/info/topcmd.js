// cr: Abdul MD
const cs = require('../../lib/cmdstats')
const { bar } = require('../../lib/fx')
module.exports = {
  name: 'myusage', command: ["myusage"], category: 'info', emoji: '📊', desc: 'Command sab se aksar istemal hota hai (global) aur History pemakaianmu', usage: '[saya]',
  run: async ({ command, args, sender, reply, prefix, isGroup }) => {
    const mine = command === 'riwayat' || command === 'myusage' || ['saya', 'me'].includes((args[0] || '').toLowerCase())
    if (mine && isGroup) return reply('Use private chat for personal usage.')
    if (mine) {
      const u = cs.userStat(sender)
      const top = Object.entries(u.cmds).sort((a, b) => b[1] - a[1]).slice(0, 8)
      if (!u.n) return reply('Aap abhi nahi ke paas hai History pemakaian.')
      const mx = top[0][1]
      return reply(`📜 *HISTORY PEMAKAIANMU*\n\n▬ *Total command:* ${u.n}\n\n${top.map(([c, n], i) => `${['🥇', '🥈', '🥉'][i] || `${i + 1}.`} ${prefix}${c} — ${n}x\n   ${bar((n / mx) * 100, 10)}`).join('\n')}`)
    }
  }
}
