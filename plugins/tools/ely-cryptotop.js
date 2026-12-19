// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/cryptotop.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cryptotop",
  "command": [
    "cryptotop"
  ],
  "category": "tools",
  "desc": "Leaderboard trader Crypto terkaya berdasarkan nilai dompet",
  "usage": ".cryptotop",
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
module.exports = __hm.plugin("crypto/cryptotop", __meta)
