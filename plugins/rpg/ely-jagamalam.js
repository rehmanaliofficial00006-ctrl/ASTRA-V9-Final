// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/jagamalam.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jagamalam",
  "command": [
    "jagamalam"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Jaga Menara Malam untuk dapat koin, EXP, dan loot",
  "usage": ".jagamalam",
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
module.exports = __hm.plugin("rpg/jagamalam", __meta)
