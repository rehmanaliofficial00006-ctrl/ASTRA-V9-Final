// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/jahitjubah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jahitjubah",
  "command": [
    "jahitjubah"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Jahit Jubah Sihir untuk dapat koin, EXP, dan loot",
  "usage": ".jahitjubah",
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
module.exports = __hm.plugin("rpg/jahitjubah", __meta)
