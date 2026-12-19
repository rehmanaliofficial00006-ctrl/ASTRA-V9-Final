// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-rank.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rank-utama",
  "command": [
    "rank-utama",
    "rankutama",
    "rpgrank"
  ],
  "category": "rpg",
  "desc": "Fitur RPG rank-utama",
  "usage": ".rank-utama",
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
module.exports = __hm.plugin("rpg/rpg-rank", __meta)
