// cr: Abdul MD — ported from Elysia Assistant V5 (rich/pokerrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pokerrich",
  "command": [
    "pokerrich"
  ],
  "category": "rich",
  "desc": "Poker Texas Hold",
  "usage": ".pokerrich",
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
module.exports = __hm.plugin("rich/pokerrich", __meta)
