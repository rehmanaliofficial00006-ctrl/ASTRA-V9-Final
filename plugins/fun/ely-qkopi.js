// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qkopi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qkopi",
  "command": [
    "qkopi"
  ],
  "category": "fun",
  "desc": "Quotes penikmat kopi",
  "usage": ".qkopi",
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
module.exports = __hm.plugin("quotes/qkopi", __meta)
