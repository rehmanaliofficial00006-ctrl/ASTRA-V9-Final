// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/pancinglaut.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pancinglaut",
  "command": [
    "pancinglaut"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Pancing Laut Dalam untuk dapat koin, EXP, dan loot",
  "usage": ".pancinglaut",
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
module.exports = __hm.plugin("rpg/pancinglaut", __meta)
