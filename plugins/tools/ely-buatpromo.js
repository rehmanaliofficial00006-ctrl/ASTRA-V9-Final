// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatpromo.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatpromo",
  "command": [
    "buatpromo"
  ],
  "category": "tools",
  "desc": "Generator teks copywriting promo jualan siap sebar",
  "usage": ".buatpromo produk | harga_normal | harga_promo | batas",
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
module.exports = __hm.plugin("store/buatpromo", __meta)
