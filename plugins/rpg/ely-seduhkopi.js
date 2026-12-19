// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/seduhkopi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "seduhkopi",
  "command": [
    "seduhkopi"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Seduh Kopi Barista untuk dapat koin, EXP, dan loot",
  "usage": ".seduhkopi",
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
module.exports = __hm.plugin("rpg/seduhkopi", __meta)
