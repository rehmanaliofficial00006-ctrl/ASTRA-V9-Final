// cr: Abdul MD
// .openvoown — View-Once par reply karein, media owner ke PM mein chali jayegi
'use strict'
const vo = require('../../lib/viewonce')

module.exports = {
  name: 'openvoown',
  command: ['openvoown', 'rvoown', 'voown'],
  category: 'owner',
  emoji: '👁️',
  plain: true,
  owner: true,
  desc: 'View-Once media ko owner ke PM mein bhejein',
  usage: '.openvoown (View-Once par reply karein)',
  run: async ({ sock, msg, config, reply, isOwner, command }) => {
    if (!msg?.key?.fromMe && !isOwner) return reply('Yeh command sirf bot owner ke liye hai.')
    const target = vo.ownerPersonalJid() || vo.selfPersonalJid(sock, config)
    if (!target) return reply('Owner ka number nahi mila. OWNER_NUMBER config check karein.')
    return vo.runVV({
      sock, msg, config, reply, cmdName: command || 'openvoown', targetJid: target,
      label: '👁️ *View-Once Opened → Owner PM*'
    })
  }
}
