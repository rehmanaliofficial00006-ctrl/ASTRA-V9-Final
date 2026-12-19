// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/ngamen.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ngamen",
  "command": [
    "ngamen"
  ],
  "category": "rpg",
  "desc": "Ngamen di jalanan untuk mencari koin",
  "usage": ".ngamen",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 120,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/ngamen", __meta)
