'use strict'
const api = require('../../lib/astra-providers')
let running = false
let lastTest = 0
module.exports = {
  name:'providertest', command:['providertest'], category:'owner', owner:true,
  desc:'Check providers with small requests (API quota may be used)', usage:'.providertest <kyzz|neoxr|cuki|aqua|fishaudio|all>',
  async run(ctx) {
    if (!ctx.isOwner) return ctx.reply('🔒 Sirf owner ke liye.')
    const name = String(ctx.text || '').trim().toLowerCase()
    const selected = name === 'all' ? Object.keys(api.PROVIDERS) : Object.hasOwn(api.PROVIDERS,name) ? [name] : []
    if (!selected.length) return ctx.reply('Istemal: ' + (ctx.prefix || '.') + 'providertest <kyzz|neoxr|cuki|aqua|fishaudio|all>\nAPI quota use ho sakta hai. Fish Audio test mein synthesis nahi hoti.')
    if (running || Date.now()-lastTest < 60000) return ctx.reply('❌ Test already running ya cooldown. 60 seconds wait karein.')
    running = true; lastTest = Date.now()
    try {
      const rows = await Promise.all(selected.map(n => api.test(n)))
      return ctx.reply('🧪 *ASTRA API TEST*\n\n' + rows.map(r => api.PROVIDERS[r.name].name + ': ' + r.result).join('\n'))
    } finally { running = false }
  }
}
