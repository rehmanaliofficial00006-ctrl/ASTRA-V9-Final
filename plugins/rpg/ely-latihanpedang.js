// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/latihanpedang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "latihanpedang",
  "command": [
    "latihanpedang"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Latihan Pedang untuk dapat koin, EXP, dan loot",
  "usage": ".latihanpedang",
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
module.exports = __hm.plugin("rpg/latihanpedang", __meta)
