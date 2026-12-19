// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hexencode.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hexencode",
  "command": [
    "hexencode",
    "tohex"
  ],
  "category": "tools",
  "desc": "Encode teks ke heksadesimal",
  "usage": ".hexencode <teks>",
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
module.exports = __hm.plugin("tools/hexencode", __meta)
