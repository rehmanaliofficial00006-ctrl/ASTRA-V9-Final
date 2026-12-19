// cr: Abdul MD — ported from Elysia Assistant V5 (tools/arrowpoints.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "arrowpoints",
  "command": [
    "arrowpoints",
    "arrow"
  ],
  "category": "tools",
  "desc": "Tambah panah tiap baris",
  "usage": ".arrowpoints <teks>",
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
module.exports = __hm.plugin("tools/arrowpoints", __meta)
