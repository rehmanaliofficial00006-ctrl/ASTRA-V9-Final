// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/selamdasar.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "selamdasar",
  "command": [
    "selamdasar"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Selam Dasar Laut untuk dapat koin, EXP, dan loot",
  "usage": ".selamdasar",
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
module.exports = __hm.plugin("rpg/selamdasar", __meta)
