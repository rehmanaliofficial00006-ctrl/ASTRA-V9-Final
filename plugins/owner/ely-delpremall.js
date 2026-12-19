// cr: Abdul MD — ported from Elysia Assistant V5 (owner/delpremall.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "delpremall",
  "command": [
    "delpremall",
    "delpremiumall",
    "removepremall"
  ],
  "category": "owner",
  "desc": "Menghapus semua member grup dari premium",
  "usage": ".delprem all",
  "owner": true,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("owner/delpremall", __meta)
