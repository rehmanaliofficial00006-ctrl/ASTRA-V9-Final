// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-warnet.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "warnet",
  "command": ["mainwarnet"],
  "category": "rpg",
  "desc": "Fitur RPG warnet",
  "usage": ".mainwarnet",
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
module.exports = __hm.plugin("rpg/rpg-warnet", __meta)
