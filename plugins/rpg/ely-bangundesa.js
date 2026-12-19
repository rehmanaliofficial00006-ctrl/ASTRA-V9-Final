// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/bangundesa.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bangundesa",
  "command": [
    "bangundesa"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Bangun Infrastruktur Desa untuk dapat koin, EXP, dan loot",
  "usage": ".bangundesa",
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
module.exports = __hm.plugin("rpg/bangundesa", __meta)
