// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-bagiuang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bagiuang",
  "command": ["bagikoin"],
  "category": "rpg",
  "desc": "Fitur RPG bagiuang",
  "usage": ".bagikoin",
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
module.exports = __hm.plugin("rpg/rpg-bagiuang", __meta)
