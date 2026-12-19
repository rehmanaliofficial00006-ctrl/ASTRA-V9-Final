// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/tipsnabung.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tipsnabung",
  "command": [
    "tipsnabung"
  ],
  "category": "fun",
  "desc": "Dapatkan Tips Menabung & Keuangan acak setiap hari",
  "usage": ".tipsnabung",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("quotes/tipsnabung", __meta)
