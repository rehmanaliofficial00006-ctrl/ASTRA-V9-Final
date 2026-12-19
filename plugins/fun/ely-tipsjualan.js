// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/tipsjualan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tipsjualan",
  "command": [
    "tipsjualan"
  ],
  "category": "fun",
  "desc": "Dapatkan Tips Jualan Online acak setiap hari",
  "usage": ".tipsjualan",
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
module.exports = __hm.plugin("quotes/tipsjualan", __meta)
