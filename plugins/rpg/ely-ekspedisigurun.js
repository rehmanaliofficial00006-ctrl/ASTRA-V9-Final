// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/ekspedisigurun.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ekspedisigurun",
  "command": [
    "ekspedisigurun"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Ekspedisi Gurun Pasir untuk dapat koin, EXP, dan loot",
  "usage": ".ekspedisigurun",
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
module.exports = __hm.plugin("rpg/ekspedisigurun", __meta)
