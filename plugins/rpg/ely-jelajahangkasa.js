// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/jelajahangkasa.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jelajahangkasa",
  "command": [
    "jelajahangkasa"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Jelajah Luar Angkasa untuk dapat koin, EXP, dan loot",
  "usage": ".jelajahangkasa",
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
module.exports = __hm.plugin("rpg/jelajahangkasa", __meta)
