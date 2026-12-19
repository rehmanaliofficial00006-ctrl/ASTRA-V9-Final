// cr: Abdul MD — ported from Elysia Assistant V5 (rich/caturrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "caturrich",
  "command": [
    "caturrich",
    "caturbot"
  ],
  "category": "rich",
  "desc": "Catur Multiplayer (2 Pemain Pass & Play + Auto-Rotate Papan + Timer) & VS Bot AI (3 Level)",
  "usage": ".caturrich [@lawan / nama_lawan]",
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
module.exports = __hm.plugin("rich/caturrich", __meta)
