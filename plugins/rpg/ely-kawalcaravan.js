// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/kawalcaravan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kawalcaravan",
  "command": [
    "kawalcaravan"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Kawal Caravan Dagang untuk dapat koin, EXP, dan loot",
  "usage": ".kawalcaravan",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 45,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/kawalcaravan", __meta)
