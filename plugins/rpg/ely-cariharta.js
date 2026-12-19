// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/cariharta.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cariharta",
  "command": [
    "cariharta"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Cari Harta Karun untuk dapat koin, EXP, dan loot",
  "usage": ".cariharta",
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
module.exports = __hm.plugin("rpg/cariharta", __meta)
