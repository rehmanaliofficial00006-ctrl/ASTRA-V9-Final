// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/dogeprice.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "dogeprice",
  "command": [
    "dogeprice"
  ],
  "category": "tools",
  "desc": "Cek harga & grafik cepat koin DOGE",
  "usage": ".dogeprice",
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
module.exports = __hm.plugin("crypto/dogeprice", __meta)
