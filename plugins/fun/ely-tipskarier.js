// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/tipskarier.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tipskarier",
  "command": [
    "tipskarier"
  ],
  "category": "fun",
  "desc": "Dapatkan Tips Pengembangan Karier acak setiap hari",
  "usage": ".tipskarier",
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
module.exports = __hm.plugin("quotes/tipskarier", __meta)
