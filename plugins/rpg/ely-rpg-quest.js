// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-quest.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quest-utama",
  "command": [
    "quest-utama",
    "questutama",
    "rpgquest"
  ],
  "category": "rpg",
  "desc": "Fitur RPG quest-utama",
  "usage": ".quest-utama",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/rpg-quest", __meta)
