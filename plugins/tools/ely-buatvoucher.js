// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatvoucher.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatvoucher",
  "command": [
    "buatvoucher"
  ],
  "category": "tools",
  "desc": "Generate kode voucher promo acak untuk toko",
  "usage": ".buatvoucher [prefix] [jumlah]",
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
module.exports = __hm.plugin("store/buatvoucher", __meta)
