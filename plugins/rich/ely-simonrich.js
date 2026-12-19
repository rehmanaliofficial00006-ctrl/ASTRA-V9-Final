// cr: Abdul MD — ported from Elysia Assistant V5 (rich/simonrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "simonrich",
  "command": [
    "simonrich",
    "simon"
  ],
  "category": "rich",
  "desc": "Ikuti urutan cahaya kristal yang makin panjang di tiap level",
  "usage": ".simonrich",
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
module.exports = __hm.plugin("rich/simonrich", __meta)
