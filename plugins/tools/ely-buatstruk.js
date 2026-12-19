// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatstruk.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatstruk",
  "command": [
    "buatstruk",
    "struk"
  ],
  "category": "tools",
  "desc": "Buat struk transaksi lunas siap kirim ke pelanggan",
  "usage": ".buatstruk nama | produk | nominal | metode",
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
module.exports = __hm.plugin("store/buatstruk", __meta)
