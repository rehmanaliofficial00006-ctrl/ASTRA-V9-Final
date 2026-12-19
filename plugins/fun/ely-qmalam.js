// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qmalam.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qmalam",
  "command": [
    "qmalam"
  ],
  "category": "fun",
  "desc": "Quotes malam tenang",
  "usage": ".qmalam",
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
module.exports = __hm.plugin("quotes/qmalam", __meta)
