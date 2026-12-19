// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/tempaarmor.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tempaarmor",
  "command": [
    "tempaarmor"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Tempa Armor Baja untuk dapat koin, EXP, dan loot",
  "usage": ".tempaarmor",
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
module.exports = __hm.plugin("rpg/tempaarmor", __meta)
