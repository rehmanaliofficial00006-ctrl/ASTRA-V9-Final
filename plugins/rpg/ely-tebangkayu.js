// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/tebangkayu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tebangkayu",
  "command": [
    "tebangkayu"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Tebang Kayu Hutan untuk dapat koin, EXP, dan loot",
  "usage": ".tebangkayu",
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
module.exports = __hm.plugin("rpg/tebangkayu", __meta)
