// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qsahabat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qsahabat",
  "command": [
    "qsahabat"
  ],
  "category": "fun",
  "desc": "Quotes persahabatan sejati",
  "usage": ".qsahabat",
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
module.exports = __hm.plugin("quotes/qsahabat", __meta)
