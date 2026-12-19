// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-cook.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cook-utama",
  "command": [
    "cook-utama",
    "cookutama",
    "rpgcook"
  ],
  "category": "rpg",
  "desc": "Fitur RPG cook-utama",
  "usage": ".cook-utama",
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
module.exports = __hm.plugin("rpg/rpg-cook", __meta)
