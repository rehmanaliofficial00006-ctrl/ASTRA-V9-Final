// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/cryptoportfoliov3.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cryptoportfoliov3",
  "command": [
    "cryptoportfoliov3",
    "cwallet",
    "walletcrypto"
  ],
  "category": "tools",
  "desc": "Lihat isi dompet Crypto & total profit/loss kamu",
  "usage": ".cryptoportfolio",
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
module.exports = __hm.plugin("crypto/cryptoportfoliov3", __meta)
