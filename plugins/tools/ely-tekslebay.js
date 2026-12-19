// cr: Abdul MD — ported from Elysia Assistant V5 (tools/tekslebay.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tekslebay",
  "command": ["tekslebay"],
  "category": "tools",
  "desc": "Ubah teks menjadi gaya huruf besar-kecil bergantian (sPoNgEbOb)",
  "usage": ".tekslebay <teks>",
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
module.exports = __hm.plugin("tools/tekslebay", __meta)
