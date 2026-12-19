// cr: Abdul MD — ported from Elysia Assistant V5 (store/liststore.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "liststore",
  "command": [
    "liststore",
    "listproduk",
    "produk"
  ],
  "category": "tools",
  "desc": "Lihat daftar produk store grup atau detail 1 produk tertentu",
  "usage": ".liststore [nama_produk]",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("store/liststore", __meta)
