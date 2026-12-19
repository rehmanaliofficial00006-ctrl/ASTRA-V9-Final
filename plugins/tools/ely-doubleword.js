// cr: Abdul MD — ported from Elysia Assistant V5 (tools/doubleword.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "doubleword",
  "command": [
    "doubleword",
    "doubl"
  ],
  "category": "tools",
  "desc": "Gandakan tiap kata",
  "usage": ".doubleword <teks>",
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
module.exports = __hm.plugin("tools/doubleword", __meta)
