// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-deposit.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "deposit-utama",
  "command": [
    "deposit-utama",
    "depositutama",
    "rpgdeposit"
  ],
  "category": "rpg",
  "desc": "Fitur RPG deposit-utama",
  "usage": ".deposit-utama",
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
module.exports = __hm.plugin("rpg/rpg-deposit", __meta)
