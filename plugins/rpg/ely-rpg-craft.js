// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-craft.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "craft-utama",
  "command": [
    "craft-utama",
    "craftutama",
    "rpgcraft"
  ],
  "category": "rpg",
  "desc": "Fitur RPG craft-utama",
  "usage": ".craft-utama",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/rpg-craft", __meta)
