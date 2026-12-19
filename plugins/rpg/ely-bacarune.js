// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/bacarune.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bacarune",
  "command": [
    "bacarune"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Baca Rune Kuno untuk dapat koin, EXP, dan loot",
  "usage": ".bacarune",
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
module.exports = __hm.plugin("rpg/bacarune", __meta)
