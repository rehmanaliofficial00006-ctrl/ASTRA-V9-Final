// cr: Abdul MD — ported from Elysia Assistant V5 (maker/fakegcios.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fakegcios",
  "command": [
    "fakegcios",
    "fakegcios2",
    "fgcios",
    "fgcios2",
    "fakegroupios",
    "fakegroupios2"
  ],
  "category": "maker",
  "desc": "Buat tampilan Fake Info Grup WA iOS dari grup ini (deteksi anggota & admin asli). .fakegcios = gelap, .fakegcios2 = terang",
  "usage": ".fakegcios [Nama|Jumlah|Deskripsi] atau .fakegcios2 [Nama|Jumlah|Deskripsi]",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 6,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("maker/fakegcios", __meta)
