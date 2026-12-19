// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/faktahewan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "faktahewan",
  "command": [
    "faktahewan"
  ],
  "category": "fun",
  "desc": "Fakta unik dunia hewan",
  "usage": ".faktahewan",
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
module.exports = __hm.plugin("quotes/faktahewan", __meta)
