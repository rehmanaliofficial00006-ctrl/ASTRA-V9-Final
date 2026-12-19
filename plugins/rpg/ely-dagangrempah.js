// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/dagangrempah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "dagangrempah",
  "command": [
    "dagangrempah"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Dagang Rempah Nusantara untuk dapat koin, EXP, dan loot",
  "usage": ".dagangrempah",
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
module.exports = __hm.plugin("rpg/dagangrempah", __meta)
