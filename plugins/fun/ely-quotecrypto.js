// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotecrypto.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotecrypto",
  "command": [
    "quotecrypto"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Dunia Crypto acak setiap hari",
  "usage": ".quotecrypto",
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
module.exports = __hm.plugin("quotes/quotecrypto", __meta)
