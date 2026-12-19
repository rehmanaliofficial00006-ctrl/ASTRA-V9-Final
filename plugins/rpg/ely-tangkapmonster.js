// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/tangkapmonster.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tangkapmonster",
  "command": [
    "tangkapmonster"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Tangkap Monster Langka untuk dapat koin, EXP, dan loot",
  "usage": ".tangkapmonster",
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
module.exports = __hm.plugin("rpg/tangkapmonster", __meta)
