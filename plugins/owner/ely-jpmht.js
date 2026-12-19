// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/jpmht.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jpmht",
  "command": [
    "jpmht"
  ],
  "category": "owner",
  "desc": "Fitur jpm jpmht",
  "usage": ".jpmht",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("jpm/jpmht", __meta)
