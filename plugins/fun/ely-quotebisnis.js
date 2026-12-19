// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/quotebisnis.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "quotebisnis",
  "command": [
    "quotebisnis"
  ],
  "category": "fun",
  "desc": "Dapatkan Quote Bisnis & Wirausaha acak setiap hari",
  "usage": ".quotebisnis",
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
module.exports = __hm.plugin("quotes/quotebisnis", __meta)
