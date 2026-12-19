// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/meditasichi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "meditasichi",
  "command": [
    "meditasichi"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Meditasi Energi Chi untuk dapat koin, EXP, dan loot",
  "usage": ".meditasichi",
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
module.exports = __hm.plugin("rpg/meditasichi", __meta)
