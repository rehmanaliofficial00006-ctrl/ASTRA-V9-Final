// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/lukiskanvas.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "lukiskanvas",
  "command": [
    "lukiskanvas"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Lukis Kanvas Agung untuk dapat koin, EXP, dan loot",
  "usage": ".lukiskanvas",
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
module.exports = __hm.plugin("rpg/lukiskanvas", __meta)
