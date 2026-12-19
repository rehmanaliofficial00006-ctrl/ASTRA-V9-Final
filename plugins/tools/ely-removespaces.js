// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removespaces.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removespaces",
  "command": [
    "removespaces",
    "hapusspasi"
  ],
  "category": "tools",
  "desc": "Hapus semua spasi",
  "usage": ".removespaces <teks>",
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
module.exports = __hm.plugin("tools/removespaces", __meta)
