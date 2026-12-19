// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotesaham.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotesaham",
  "command": [
    "quotesaham"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Investasi Saham acak setiap hari",
  "usage": ".quotesaham",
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
module.exports = __hm.plugin("quotes/quotesaham", __meta)
