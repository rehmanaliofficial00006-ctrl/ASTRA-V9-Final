// cr: Abdul MD — ported from Elysia Assistant V5 (group/cekabsen.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekabsen",
  "command": [
    "cekabsen",
    "listabsen",
    "daftarabsen",
    "lihathadir"
  ],
  "category": "group",
  "desc": "Lihat daftar peserta yang sudah absen",
  "usage": ".cekabsen",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("group/cekabsen", __meta)
