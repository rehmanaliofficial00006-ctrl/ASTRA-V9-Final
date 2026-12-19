// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/ujiansihir.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ujiansihir",
  "command": [
    "ujiansihir"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Ujian Akademi Sihir untuk dapat koin, EXP, dan loot",
  "usage": ".ujiansihir",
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
module.exports = __hm.plugin("rpg/ujiansihir", __meta)
