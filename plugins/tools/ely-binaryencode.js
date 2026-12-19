// cr: Abdul MD — ported from Elysia Assistant V5 (tools/binaryencode.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "binaryencode",
  "command": [
    "binaryencode",
    "tobinary"
  ],
  "category": "tools",
  "desc": "Encode teks ke biner",
  "usage": ".binaryencode <teks>",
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
module.exports = __hm.plugin("tools/binaryencode", __meta)
