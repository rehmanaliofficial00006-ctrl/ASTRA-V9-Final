// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/cryptomining.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cryptomining",
  "command": [
    "cryptomining"
  ],
  "category": "tools",
  "desc": "Mining Crypto gratis setiap 10 menit untuk dapat token ELYS/Koin",
  "usage": ".cryptomining",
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
module.exports = __hm.plugin("crypto/cryptomining", __meta)
