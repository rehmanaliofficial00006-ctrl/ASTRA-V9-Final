// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-mancing.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mancing",
  "command": [
    "mancing",
    "pancing",
    "memancing"
  ],
  "category": "rpg",
  "desc": "Fitur RPG mancing",
  "usage": ".mancing",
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
module.exports = __hm.plugin("rpg/rpg-mancing", __meta)
