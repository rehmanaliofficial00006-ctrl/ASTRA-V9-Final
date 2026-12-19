// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/ramualkimi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ramualkimi",
  "command": [
    "ramualkimi"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Ramu Ramuan Alkimia untuk dapat koin, EXP, dan loot",
  "usage": ".ramualkimi",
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
module.exports = __hm.plugin("rpg/ramualkimi", __meta)
