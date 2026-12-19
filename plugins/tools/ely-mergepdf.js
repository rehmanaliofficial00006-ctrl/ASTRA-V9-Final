// cr: Abdul MD — ported from Elysia Assistant V5 (tools/mergepdf.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mergepdf",
  "command": [
    "mergepdf",
    "gabungpdf"
  ],
  "category": "tools",
  "desc": "Gabungkan beberapa file PDF menjadi satu dokumen utuh (100% lokal)",
  "usage": ".mergepdf (reply/kirim PDF satu per satu, lalu ketik .mergepdf selesai)",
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
module.exports = __hm.plugin("tools/mergepdf", __meta)
