// cr: Abdul MD — ported from Elysia Assistant V5 (tools/splitpdf.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "splitpdf",
  "command": [
    "splitpdf",
    "pisahpdf",
    "potongpdf"
  ],
  "category": "tools",
  "desc": "Ambil halaman tertentu dari file PDF (misal 1-3 atau 1,3,5)",
  "usage": ".splitpdf <halaman> (reply file PDF)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 4,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/splitpdf", __meta)
