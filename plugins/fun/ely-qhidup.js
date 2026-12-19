// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qhidup.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qhidup",
  "command": [
    "qhidup"
  ],
  "category": "fun",
  "desc": "Quotes refleksi hidup",
  "usage": ".qhidup",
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
module.exports = __hm.plugin("quotes/qhidup", __meta)
