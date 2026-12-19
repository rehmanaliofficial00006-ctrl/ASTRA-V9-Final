// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/tipsfokus.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tipsfokus",
  "command": [
    "tipsfokus"
  ],
  "category": "fun",
  "desc": "Dapatkan Tips Meningkatkan Fokus acak setiap hari",
  "usage": ".tipsfokus",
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
module.exports = __hm.plugin("quotes/tipsfokus", __meta)
