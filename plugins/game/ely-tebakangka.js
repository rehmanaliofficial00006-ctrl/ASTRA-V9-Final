// cr: Abdul MD — ported from Elysia Assistant V5 (game/tebakangka.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tebakangka",
  "command": ["guessnum","tangka","tebakangka2"],
  "category": "game",
  "desc": "Tebak angka rahasia 1–100 dengan radar panas/dingin",
  "usage": ".tebakangka",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("game/tebakangka", __meta)
