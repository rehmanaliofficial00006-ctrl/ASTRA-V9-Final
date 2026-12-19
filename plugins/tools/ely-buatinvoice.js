// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatinvoice.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatinvoice",
  "command": ["buatinvoice","invoice2"],
  "category": "tools",
  "desc": "Buat nota/invoice pesanan rapi siap kirim ke pelanggan",
  "usage": ".buatinvoice nama | produk | qty | harga",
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
module.exports = __hm.plugin("store/buatinvoice", __meta)
