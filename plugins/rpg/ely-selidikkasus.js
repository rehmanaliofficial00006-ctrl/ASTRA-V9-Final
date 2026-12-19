// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/selidikkasus.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "selidikkasus",
  "command": [
    "selidikkasus"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Selidiki Kasus Misteri untuk dapat koin, EXP, dan loot",
  "usage": ".selidikkasus",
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
module.exports = __hm.plugin("rpg/selidikkasus", __meta)
