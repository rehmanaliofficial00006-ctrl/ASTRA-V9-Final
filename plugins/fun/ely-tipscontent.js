// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/tipscontent.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tipscontent",
  "command": [
    "tipscontent"
  ],
  "category": "fun",
  "desc": "Dapatkan Tips Konten Kreator acak setiap hari",
  "usage": ".tipscontent",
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
module.exports = __hm.plugin("quotes/tipscontent", __meta)
