// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotesukses.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotesukses",
  "command": [
    "quotesukses"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Sukses acak setiap hari",
  "usage": ".quotesukses",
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
module.exports = __hm.plugin("quotes/quotesukses", __meta)
