// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/hackterminal.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hackterminal",
  "command": [
    "hackterminal"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Retas Terminal Cyber untuk dapat koin, EXP, dan loot",
  "usage": ".hackterminal",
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
module.exports = __hm.plugin("rpg/hackterminal", __meta)
