// cr: Abdul MD
// plugins/owner/mode.js — Authoritative .mode command (PUBLIC / PRIVATE / GROUP)
'use strict'

const config = require('../../config')
const owners = require('../../lib/owners')
const modeManager = require('../../lib/mode')

function verifyTrustedOwner(ctx) {
  if (!ctx || ctx.isOwner !== true) return false
  if (ctx.msg) {
    const sockUser = ctx.sock && ctx.sock.user ? ctx.sock.user : null
    const isOwnerSocket = sockUser && (owners.isOwner(sockUser.id) || owners.isOwner(sockUser.lid))
    if (ctx.msg.key && ctx.msg.key.fromMe && isOwnerSocket) return true
    if (owners.isOwnerMsg(ctx.msg)) return true
  }
  if (ctx.sender && owners.isOwner(ctx.sender)) return true
  return false
}

module.exports = {
  name: 'mode',
  command: ['mode'],
  category: 'owner',
  desc: 'View or switch Abdul MD bot mode (public, private, group)',
  usage: '.mode [public|private|group]',
  owner: true,

  async run(ctx) {
    const reply = (t) => (typeof ctx.reply === 'function' ? ctx.reply(t) : null)
    if (!verifyTrustedOwner(ctx)) {
      return reply(config.mess?.only?.owner || '🔒 Ye command sirf *Abdul MD Owner* ke liye hai.')
    }

    const prefix = ctx.prefix || config.prefix || '.'
    const arg = String((ctx.args && ctx.args[0]) || ctx.text || '').trim().toLowerCase()

    if (!arg) {
      const current = modeManager.getMode()
      const label = modeManager.getModeLabel(current)
      const desc = modeManager.getModeDescription(current)
      return reply([
        '╭───「 ⚙️ *ABDUL MD — BOT MODE* 」───╮',
        `│ Active Mode: *${label}*`,
        `│ ${desc}`,
        '│',
        '│ *Available Modes:*',
        `│ ▸ \`${prefix}mode public\` — Everyone (private & groups)`,
        `│ ▸ \`${prefix}mode private\` — Owner only (private & groups)`,
        `│ ▸ \`${prefix}mode group\` — Private chats only (ignores groups)`,
        '╰────────────────────────────────────╯'
      ].join('\n'))
    }

    if (!modeManager.VALID_MODES.includes(arg)) {
      return reply([
        '❌ *Invalid Mode*',
        `Mode \`${arg}\` supported nahi hai.`,
        `Valid options: *public*, *private*, *group*`,
        `Example: \`${prefix}mode public\``
      ].join('\n'))
    }

    const res = modeManager.setMode(arg)
    if (!res.ok) {
      return reply(`❌ ${res.error}`)
    }

    if (ctx.settings && typeof ctx.settings === 'object') {
      ctx.settings.mode = res.mode
    }

    const label = modeManager.getModeLabel(res.mode)
    const desc = modeManager.getModeDescription(res.mode)
    return reply([
      `✅ *Abdul MD Mode Updated: ${label}*`,
      desc
    ].join('\n'))
  }
}
