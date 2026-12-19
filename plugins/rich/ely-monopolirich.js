// cr: Abdul MD — ported from Elysia Assistant V5 (rich/monopolirich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "monopolirich",
  "command": [
    "monopolirich"
  ],
  "category": "rich",
  "desc": "Monopoli lawan bot: 40 petak kota Indonesia, beli, sewa, naikkan level, penjara",
  "usage": ".monopolirich",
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
module.exports = __hm.plugin("rich/monopolirich", __meta)
