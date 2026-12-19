// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/pahatpatung.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pahatpatung",
  "command": [
    "pahatpatung"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Pahat Patung Seni untuk dapat koin, EXP, dan loot",
  "usage": ".pahatpatung",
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
module.exports = __hm.plugin("rpg/pahatpatung", __meta)
