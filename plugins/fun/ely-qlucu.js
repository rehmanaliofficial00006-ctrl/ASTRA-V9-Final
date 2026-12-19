// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qlucu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qlucu",
  "command": [
    "qlucu"
  ],
  "category": "fun",
  "desc": "Quotes lucu santai",
  "usage": ".qlucu",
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
module.exports = __hm.plugin("quotes/qlucu", __meta)
