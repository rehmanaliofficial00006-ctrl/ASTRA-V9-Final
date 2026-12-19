// cr: Abdul MD — ported from Elysia Assistant V5 (rich/othellorich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "othellorich",
  "command": [
    "othellorich"
  ],
  "category": "rich",
  "desc": "Othello lawan bot: papan 8x8, petunjuk langkah, 3 level, bot minimax",
  "usage": ".othellorich",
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
module.exports = __hm.plugin("rich/othellorich", __meta)
