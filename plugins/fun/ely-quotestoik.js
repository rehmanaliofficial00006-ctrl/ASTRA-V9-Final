// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotestoik.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotestoik",
  "command": [
    "quotestoik"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Stoikisme acak setiap hari",
  "usage": ".quotestoik",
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
module.exports = __hm.plugin("quotes/quotestoik", __meta)
