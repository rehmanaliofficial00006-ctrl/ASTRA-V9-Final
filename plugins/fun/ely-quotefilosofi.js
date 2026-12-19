// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotefilosofi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotefilosofi",
  "command": [
    "quotefilosofi"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Filosofi acak setiap hari",
  "usage": ".quotefilosofi",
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
module.exports = __hm.plugin("quotes/quotefilosofi", __meta)
