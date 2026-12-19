// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/repairkapal.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "repairkapal",
  "command": [
    "repairkapal"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Perbaiki Kapal Udara untuk dapat koin, EXP, dan loot",
  "usage": ".repairkapal",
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
module.exports = __hm.plugin("rpg/repairkapal", __meta)
