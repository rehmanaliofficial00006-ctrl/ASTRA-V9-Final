// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-kandang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kandang",
  "command": [
    "kandang"
  ],
  "category": "rpg",
  "desc": "Fitur RPG kandang",
  "usage": ".kandang",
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
module.exports = __hm.plugin("rpg/rpg-kandang", __meta)
