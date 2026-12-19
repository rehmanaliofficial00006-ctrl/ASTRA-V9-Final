// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-nebang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "nebang",
  "command": ["tebang"],
  "category": "rpg",
  "desc": "Fitur RPG nebang",
  "usage": ".tebang",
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
module.exports = __hm.plugin("rpg/rpg-nebang", __meta)
