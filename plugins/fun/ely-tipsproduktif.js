// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/tipsproduktif.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tipsproduktif",
  "command": [
    "tipsproduktif"
  ],
  "category": "fun",
  "desc": "Dapatkan Tips Produktivitas acak setiap hari",
  "usage": ".tipsproduktif",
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
module.exports = __hm.plugin("quotes/tipsproduktif", __meta)
