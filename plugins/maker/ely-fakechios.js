// cr: Abdul MD — ported from Elysia Assistant V5 (maker/fakechios.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fakechios",
  "command": [
    "fakechios",
    "fakechios2",
    "fchios",
    "fchios2",
    "fakechannelios",
    "fakechannelios2"
  ],
  "category": "maker",
  "desc": "Buat tampilan Fake Info Saluran (Channel) WA iOS. .fakechios = gelap, .fakechios2 = terang",
  "usage": ".fakechios Nama|Pengikut|Deskripsi|Tanggal|Dijangkau|PengikutBersih",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 6,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("maker/fakechios", __meta)
