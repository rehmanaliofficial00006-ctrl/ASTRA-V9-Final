// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/panggilarwah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "panggilarwah",
  "command": [
    "panggilarwah"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Panggil Roh Pelindung untuk dapat koin, EXP, dan loot",
  "usage": ".panggilarwah",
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
module.exports = __hm.plugin("rpg/panggilarwah", __meta)
