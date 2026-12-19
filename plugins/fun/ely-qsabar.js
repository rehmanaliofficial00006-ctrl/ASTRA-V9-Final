// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qsabar.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qsabar",
  "command": [
    "qsabar"
  ],
  "category": "fun",
  "desc": "Quotes tentang kesabaran",
  "usage": ".qsabar",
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
module.exports = __hm.plugin("quotes/qsabar", __meta)
