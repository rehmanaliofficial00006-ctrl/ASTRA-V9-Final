// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qcinta.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qcinta",
  "command": [
    "qcinta"
  ],
  "category": "fun",
  "desc": "Quotes cinta hangat",
  "usage": ".qcinta",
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
module.exports = __hm.plugin("quotes/qcinta", __meta)
