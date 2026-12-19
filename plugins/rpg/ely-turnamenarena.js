// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/turnamenarena.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "turnamenarena",
  "command": [
    "turnamenarena"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Turnamen Arena Juara untuk dapat koin, EXP, dan loot",
  "usage": ".turnamenarena",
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
module.exports = __hm.plugin("rpg/turnamenarena", __meta)
