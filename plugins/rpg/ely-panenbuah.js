// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/panenbuah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "panenbuah",
  "command": [
    "panenbuah"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Panen Kebun Buah untuk dapat koin, EXP, dan loot",
  "usage": ".panenbuah",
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
module.exports = __hm.plugin("rpg/panenbuah", __meta)
