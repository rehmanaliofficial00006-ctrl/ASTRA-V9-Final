// .setvvcmd — view-once saver command ka naam badlein (default .vv)
'use strict'
const vo = require('../../lib/viewonce')

module.exports = {
  name: 'setvvcmd',
  command: ['setvvcmd', 'setvv', 'vvcommand'],
  category: 'owner',
  desc: 'View-once saver command ka naam badlein',
  usage: '<naam> | reset',
  owner: true,
  run: async ({ args, reply }) => {
    const raw = (args[0] || '').toLowerCase().replace(/^\./, '')
    const cur = vo.vvName()
    if (!raw) {
      return reply(`*VIEW-ONCE SAVER COMMAND*\n\nAbhi: .${cur}\n\nBadlein: .setvvcmd <naam>\nReset: .setvvcmd reset\n\nMisal: .setvvcmd save → phir View-Once par .save likh kar reply karein.`)
    }
    if (raw === 'reset' || raw === 'default') {
      vo.setVvName('vv')
      return reply('✅ View-once saver command wapas *.vv* ho gaya.')
    }
    if (!/^[a-z][a-z0-9]{0,24}$/.test(raw)) {
      return reply('ℹ️ *Istemal:* .setvvcmd <naam>\nNaam harf se shuru ho, sirf harf/number, max 25 characters. Misal: .setvvcmd save')
    }
    if (!vo.BUILTIN.includes(raw) && (global.__vanPlugins?.() || []).some(p => [].concat(p.command || []).includes(raw))) {
      return reply('Yeh command pehle se use mein hai. Doosra naam chunein.')
    }
    vo.setVvName(raw)
    return reply(`✅ View-once saver ab *.${raw}* hai.\n\nView-Once par .${raw} se reply karein. (.vv, .vo, .viewonce aur .rvo bhi chalte rahenge.)`)
  }
}
