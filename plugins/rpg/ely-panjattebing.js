// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/panjattebing.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "panjattebing",
  "command": [
    "panjattebing"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Panjat Tebing Naga untuk dapat koin, EXP, dan loot",
  "usage": ".panjattebing",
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
module.exports = __hm.plugin("rpg/panjattebing", __meta)
