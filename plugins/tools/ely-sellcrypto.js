// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/sellcrypto.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sellcrypto",
  "command": [
    "sellcrypto",
    "jualcrypto"
  ],
  "category": "tools",
  "desc": "Jual aset Crypto dan cairkan profit Koin (.sellcrypto BTC 1)",
  "usage": ".sellcrypto BTC 1",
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
module.exports = __hm.plugin("crypto/sellcrypto", __meta)
