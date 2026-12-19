// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/cryptoclaim.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cryptoclaim",
  "command": [
    "cryptoclaim"
  ],
  "category": "tools",
  "desc": "Tarik hasil staking Crypto beserta bunga 5%",
  "usage": ".cryptoclaim",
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
module.exports = __hm.plugin("crypto/cryptoclaim", __meta)
