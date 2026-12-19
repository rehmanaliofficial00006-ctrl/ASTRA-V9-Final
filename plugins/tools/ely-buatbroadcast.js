// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatbroadcast.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatbroadcast",
  "command": [
    "buatbroadcast"
  ],
  "category": "tools",
  "desc": "Format pesan broadcast pengumuman atau promo toko",
  "usage": ".buatbroadcast judul | isi_pesan | kontak",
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
module.exports = __hm.plugin("store/buatbroadcast", __meta)
