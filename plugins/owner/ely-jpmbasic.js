// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/jpmbasic.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jpmbasic",
  "command": [
    "jpmbasic",
    "jpmb",
    "jaser2"
  ],
  "category": "owner",
  "desc": "Fitur jpm jpmbasic",
  "usage": ".jpmbasic",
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
module.exports = __hm.plugin("jpm/jpmbasic", __meta)
