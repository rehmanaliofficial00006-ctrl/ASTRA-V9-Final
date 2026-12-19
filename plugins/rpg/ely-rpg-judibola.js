// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-judibola.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "judibola",
  "command": [
    "judibola",
    "jb",
    "taruhanbola"
  ],
  "category": "rpg",
  "desc": "Fitur RPG judibola",
  "usage": ".judibola",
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
module.exports = __hm.plugin("rpg/rpg-judibola", __meta)
