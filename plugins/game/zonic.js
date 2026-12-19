// cr: Abdul MD
// game/zonic — ek file: metadata + code feature (gabungan se engine4/plugins/game/zonic.js)
const __hm = require("../../lib/adapter/e4.js")
const __meta = {
  "name": "zonic",
  "command": [
    "zonic",
    "sonicabdul"
  ],
  "category": "game",
  "desc": "ZONIC Speed Adventure - Dual Platforms Edition",
  "usage": ".zonic",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
// Older names use the bundled successor. The original external HTML is absent.
module.exports = __hm.plugin('game/zonic', __meta, async () => ({
  config: __meta,
  handler: async (m, params) => {
    const reg = require('../../lib/adapter/modreg')
    const mod = await reg.get('engine4', 'game/zonicv2')
    return reg.handlerOf(mod)(m, params)
  }
}))
