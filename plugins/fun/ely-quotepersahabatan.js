// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotepersahabatan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotepersahabatan",
  "command": [
    "quotepersahabatan"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Persahabatan acak setiap hari",
  "usage": ".quotepersahabatan",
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
module.exports = __hm.plugin("quotes/quotepersahabatan", __meta)
