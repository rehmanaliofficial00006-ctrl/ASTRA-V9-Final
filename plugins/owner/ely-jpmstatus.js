// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/jpmstatus.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jpmstatus",
  "command": [
    "jpmstatus"
  ],
  "category": "owner",
  "desc": "Fitur jpm jpmstatus",
  "usage": ".jpmstatus",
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
module.exports = __hm.plugin("jpm/jpmstatus", __meta)
