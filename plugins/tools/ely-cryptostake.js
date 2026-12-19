// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/cryptostake.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cryptostake",
  "command": [
    "cryptostake"
  ],
  "category": "tools",
  "desc": "Stake koin Crypto untuk bunga pasif 5% (.cryptostake BTC 1)",
  "usage": ".cryptostake BTC 1",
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
module.exports = __hm.plugin("crypto/cryptostake", __meta)
