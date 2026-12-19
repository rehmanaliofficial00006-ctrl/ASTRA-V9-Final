// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cekxl.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekxl",
  "command": [
    "cekxl",
    "checkxl",
    "xlcheck",
    "xlcek"
  ],
  "category": "tools",
  "desc": "Cek informasi paket dan kuota nomor XL/Axis secara detail",
  "usage": ".cekxl <nomor>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/cekxl", __meta)
