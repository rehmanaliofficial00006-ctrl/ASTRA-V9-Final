// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-buy.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buy-utama",
  "command": [
    "buy-utama",
    "buyutama",
    "rpgbuy"
  ],
  "category": "rpg",
  "desc": "Fitur RPG buy-utama",
  "usage": ".buy-utama",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/rpg-buy", __meta)
