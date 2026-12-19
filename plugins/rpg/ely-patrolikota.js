// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/patrolikota.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "patrolikota",
  "command": [
    "patrolikota"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Patroli Keamanan Kota untuk dapat koin, EXP, dan loot",
  "usage": ".patrolikota",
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
module.exports = __hm.plugin("rpg/patrolikota", __meta)
