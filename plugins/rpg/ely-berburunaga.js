// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/berburunaga.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "berburunaga",
  "command": [
    "berburunaga"
  ],
  "category": "rpg",
  "desc": "Aktivitas RPG: Berburu Naga Kuno untuk dapat koin, EXP, dan loot",
  "usage": ".berburunaga",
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
module.exports = __hm.plugin("rpg/berburunaga", __meta)
