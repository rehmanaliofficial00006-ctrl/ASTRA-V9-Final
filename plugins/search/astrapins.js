'use strict'
const api = require('../../lib/astra-providers')
module.exports = {
  name:'astrapins', command:['astrapins'], category:'search', apiKeyName:'CUKI_API_KEY',
  desc:'Pinterest image search with up to 5 unique source links', usage:'.astrapins <query>', example:'.astrapins cinematic mountain wallpaper',
  async run(ctx) {
    const q = String(ctx.text || '').trim()
    if (!q || q.length > 160) return ctx.reply('Istemal: ' + (ctx.prefix || '.') + 'astrapins mountain landscape (max 160 characters)')
    try {
      const rows = await api.pins(q)
      return ctx.reply('🖼️ *ASTRA · Cuki Pinterest Search*\n\n' + rows.map((x,i) => (i+1)+'. '+x.title+'\n'+x.link).join('\n\n'))
    } catch(err) { return ctx.reply(api.errorMessage(err)) }
  }
}
