// cr: Abdul MD — ported from Elysia Assistant V5 (tools/konversidata.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "konversidata",
  "command": [
    "konversidata"
  ],
  "category": "tools",
  "desc": "Konversi ukuran file/data digital (B, KB, MB, GB, TB)",
  "usage": ".konversidata <angka> <B|KB|MB|GB|TB>",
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
module.exports = __hm.plugin("tools/konversidata", __meta)
