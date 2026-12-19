// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/ethprice.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ethprice",
  "command": [
    "ethprice"
  ],
  "category": "tools",
  "desc": "Cek harga & grafik cepat koin ETH",
  "usage": ".ethprice",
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
module.exports = __hm.plugin("crypto/ethprice", __meta)
