// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-mulung.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mulung",
  "command": ["pemulung"],
  "category": "rpg",
  "desc": "Fitur RPG mulung",
  "usage": ".pemulung",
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
module.exports = __hm.plugin("rpg/rpg-mulung", __meta)
