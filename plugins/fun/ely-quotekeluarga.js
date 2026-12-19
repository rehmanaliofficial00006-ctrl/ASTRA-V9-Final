// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotekeluarga.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotekeluarga",
  "command": [
    "quotekeluarga"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Keluarga acak setiap hari",
  "usage": ".quotekeluarga",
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
module.exports = __hm.plugin("quotes/quotekeluarga", __meta)
