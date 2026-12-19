// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/galifosil.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "galifosil",
  "command": [
    "galifosil"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Gali Fosil Purba untuk dapat koin, EXP, dan loot",
  "usage": ".galifosil",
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
module.exports = __hm.plugin("rpg/galifosil", __meta)
