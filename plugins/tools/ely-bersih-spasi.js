// cr: Abdul MD — ported from Elysia Assistant V5 (tools/bersih-spasi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bersih-spasi",
  "command": [
    "bersih-spasi",
    "trimspaces"
  ],
  "category": "tools",
  "desc": "Bersihkan spasi ganda",
  "usage": ".bersih-spasi halo  dunia",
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
module.exports = __hm.plugin("tools/bersih-spasi", __meta)
