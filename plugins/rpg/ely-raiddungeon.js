// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/raiddungeon.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "raiddungeon",
  "command": [
    "raiddungeon"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Raid Dungeon Gelap untuk dapat koin, EXP, dan loot",
  "usage": ".raiddungeon",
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
module.exports = __hm.plugin("rpg/raiddungeon", __meta)
