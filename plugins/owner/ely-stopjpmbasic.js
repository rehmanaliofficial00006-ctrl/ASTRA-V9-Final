// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/stopjpmbasic.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stopjpmbasic",
  "command": [
    "stopjpmbasic",
    "stopjpmb"
  ],
  "category": "owner",
  "desc": "Fitur jpm stopjpmbasic",
  "usage": ".stopjpmbasic",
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
module.exports = __hm.plugin("jpm/stopjpmbasic", __meta)
