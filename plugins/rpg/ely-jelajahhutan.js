// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/jelajahhutan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jelajahhutan",
  "command": [
    "jelajahhutan"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Jelajah Hutan Mistis untuk dapat koin, EXP, dan loot",
  "usage": ".jelajahhutan",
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
module.exports = __hm.plugin("rpg/jelajahhutan", __meta)
