// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removepunct.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removepunct",
  "command": [
    "removepunct",
    "hapustanda"
  ],
  "category": "tools",
  "desc": "Hapus tanda baca",
  "usage": ".removepunct <teks>",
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
module.exports = __hm.plugin("tools/removepunct", __meta)
