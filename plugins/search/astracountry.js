'use strict'
const api = require('../../lib/astra-providers')
module.exports = {
  name: 'astracountry', command:['astracountry'], category:'search', apiKeyName:'NEOXR_API_KEY',
  desc:'Country facts or side-by-side country comparison', usage:'.astracountry <country>[|country]', example:'.astracountry Pakistan|Turkey',
  async run(ctx) {
    const names = String(ctx.text || '').split('|').map(s => s.trim())
    if (names.length > 2 || names.some(n => !n || n.length > 80)) return ctx.reply('Istemal: ' + (ctx.prefix || '.') + 'astracountry Pakistan|Turkey')
    const rows = await Promise.all(names.map(async n => {
      try { return await api.country(n) }
      catch(e) { return api.safeText(n,80) + ': ' + api.errorMessage(e) }
    }))
    return ctx.reply('🌍 *ASTRA · Neoxr Country Brief*\n\n' + rows.join('\n\n──────────\n\n'))
  }
}
