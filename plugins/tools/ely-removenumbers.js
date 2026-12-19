// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removenumbers.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removenumbers",
  "command": [
    "removenumbers",
    "hapusangka"
  ],
  "category": "tools",
  "desc": "Hapus semua angka dari teks",
  "usage": ".removenumbers <teks>",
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
module.exports = __hm.plugin("tools/removenumbers", __meta)
