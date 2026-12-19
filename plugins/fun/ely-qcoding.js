// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qcoding.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qcoding",
  "command": [
    "qcoding"
  ],
  "category": "fun",
  "desc": "Quotes programmer & developer",
  "usage": ".qcoding",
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
module.exports = __hm.plugin("quotes/qcoding", __meta)
