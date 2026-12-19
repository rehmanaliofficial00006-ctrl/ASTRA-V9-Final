// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qislami.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qislami",
  "command": [
    "qislami"
  ],
  "category": "fun",
  "desc": "Quotes islami penyejuk hati",
  "usage": ".qislami",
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
module.exports = __hm.plugin("quotes/qislami", __meta)
