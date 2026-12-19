// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/cryptochart.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cryptochart",
  "command": [
    "cryptochart"
  ],
  "category": "tools",
  "desc": "Lihat grafik riwayat harga naik-turun koin (.cryptochart BTC)",
  "usage": ".cryptochart BTC",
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
module.exports = __hm.plugin("crypto/cryptochart", __meta)
