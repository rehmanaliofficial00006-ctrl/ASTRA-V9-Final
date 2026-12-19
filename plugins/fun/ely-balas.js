// cr: Abdul MD — ported from Elysia Assistant V5 (menfess/balas.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "balas",
  "command": [
    "balas",
    "balasmenfess",
    "bm"
  ],
  "category": "fun",
  "desc": "Balas menfess secara anonim",
  "usage": ".balas pesan",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("menfess/balas", __meta)
