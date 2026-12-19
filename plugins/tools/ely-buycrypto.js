// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/buycrypto.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buycrypto",
  "command": [
    "buycrypto",
    "belicrypto"
  ],
  "category": "tools",
  "desc": "Beli aset Crypto pakai Koin (.buycrypto BTC 1 atau all)",
  "usage": ".buycrypto BTC 1",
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
module.exports = __hm.plugin("crypto/buycrypto", __meta)
