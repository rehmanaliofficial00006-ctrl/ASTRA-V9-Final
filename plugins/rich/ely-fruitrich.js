// cr: Abdul MD — ported from Elysia Assistant V5 (rich/fruitrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fruitrich",
  "command": [
    "fruitrich",
    "fruitslice",
    "ninjafruit"
  ],
  "category": "rich",
  "desc": "Tebas buah terbang dengan swipe jari, hindari bom!",
  "usage": ".fruitrich",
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
module.exports = __hm.plugin("rich/fruitrich", __meta)
