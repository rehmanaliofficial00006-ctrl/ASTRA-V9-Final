'use strict'
const api = require('./astra-providers')
module.exports = function make({ name, desc, usage, example, format, order }) {
  return {
    name, command: [name], category: 'ai', desc, usage, example,
    apiKeyName: order?.length === 1 ? api.PROVIDERS[order[0]].env : 'KYZZ_API_KEY OR AQUA_API_KEY',
    async run(ctx) {
      const p = ctx.prefix || '.'
      const input = String(ctx.text || '').trim()
      if (!input) return ctx.reply('Istemal: ' + usage.replace(/^\./, p))
      if (input.length > 2800) return ctx.reply('❌ Text 2800 characters se kam hona chahiye.')
      let prompt
      try { prompt = format(input) } catch { return ctx.reply('Istemal: ' + usage.replace(/^\./, p)) }
      try {
        const result = await api.smartAsk(prompt, order)
        return ctx.reply('🤖 *ASTRA AI · ' + api.PROVIDERS[result.provider].name + '*\n\n' + result.answer)
      } catch (err) { return ctx.reply(api.errorMessage(err)) }
    },
  }
}
