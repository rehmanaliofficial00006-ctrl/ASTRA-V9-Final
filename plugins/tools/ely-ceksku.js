// cr: Abdul MD — ported from Elysia Assistant V5 (store/ceksku.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksku",
  "command": [
    "ceksku",
    "buatsku"
  ],
  "category": "tools",
  "desc": "Generator kode SKU produk otomatis untuk manajemen stok",
  "usage": ".ceksku <kategori> <nama_produk> [varian]",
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
module.exports = __hm.plugin("store/ceksku", __meta)
