// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/cryptonews.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cryptonews",
  "command": [
    "cryptonews"
  ],
  "category": "tools",
  "desc": "Update berita & sentimen pasar Crypto terbaru (memicu tick pasar)",
  "usage": ".cryptonews",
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
module.exports = __hm.plugin("crypto/cryptonews", __meta)
