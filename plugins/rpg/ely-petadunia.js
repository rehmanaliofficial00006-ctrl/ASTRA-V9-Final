// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/petadunia.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "petadunia",
  "command": [
    "petadunia",
    "peta",
    "belikota",
    "jelajah",
    "jualkota",
    "pasarkota",
    "pergi"
  ],
  "category": "rpg",
  "desc": "petadunia peta",
  "usage": ".petadunia peta",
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
module.exports = __hm.plugin("rpg/petadunia", __meta)
