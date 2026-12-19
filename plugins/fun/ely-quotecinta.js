// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotecinta.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotecinta",
  "command": [
    "quotecinta"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Cinta acak setiap hari",
  "usage": ".quotecinta",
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
module.exports = __hm.plugin("quotes/quotecinta", __meta)
