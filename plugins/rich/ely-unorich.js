// cr: Abdul MD — ported from Elysia Assistant V5 (rich/unorich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "unorich",
  "command": [
    "unorich"
  ],
  "category": "rich",
  "desc": "UNO lawan 1-3 bot: 108 kartu, skip, reverse, +2, wild, tombol UNO",
  "usage": ".unorich",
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
module.exports = __hm.plugin("rich/unorich", __meta)
