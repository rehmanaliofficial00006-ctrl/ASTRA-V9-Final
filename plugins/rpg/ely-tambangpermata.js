// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/tambangpermata.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tambangpermata",
  "command": [
    "tambangpermata"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Tambang Permata untuk dapat koin, EXP, dan loot",
  "usage": ".tambangpermata",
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
module.exports = __hm.plugin("rpg/tambangpermata", __meta)
