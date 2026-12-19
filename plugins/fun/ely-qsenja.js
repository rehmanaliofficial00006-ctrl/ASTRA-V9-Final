// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/qsenja.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "qsenja",
  "command": [
    "qsenja"
  ],
  "category": "fun",
  "desc": "Quotes senja estetik",
  "usage": ".qsenja",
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
module.exports = __hm.plugin("quotes/qsenja", __meta)
