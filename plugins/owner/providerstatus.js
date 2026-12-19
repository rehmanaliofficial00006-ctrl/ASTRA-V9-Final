'use strict'
const api = require('../../lib/astra-providers')
module.exports = {
  name:'providerstatus', command:['providerstatus'], category:'owner', owner:true,
  desc:'Show 5 API key configuration states and latest results without revealing keys', usage:'.providerstatus',
  async run(ctx) {
    if (!ctx.isOwner) return ctx.reply('🔒 Sirf owner ke liye.')
    const rows = api.status().map(p => p.name + ': ' + (p.configured ? '✅ Configured' : '❌ Missing') + (p.last ? ' | ' + p.last.result + ' (' + new Date(p.last.timestamp).toISOString() + ')' : ' | Live check nahi hua'))
    return ctx.reply('🔐 *ASTRA API STATUS*\n\n' + rows.join('\n') + '\n\nConfigured ka matlab live verified nahi. ' + (ctx.prefix || '.') + 'providertest <provider|all>')
  }
}
