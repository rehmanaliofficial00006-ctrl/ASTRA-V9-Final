// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/buatkue.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatkue",
  "command": [
    "buatkue"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Buat Kue Patisserie untuk dapat koin, EXP, dan loot",
  "usage": ".buatkue",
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
module.exports = __hm.plugin("rpg/buatkue", __meta)
