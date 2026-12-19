// cr: Abdul MD — ported from Elysia Assistant V5 (store/openstore.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "openstore",
  "command": [
    "openstore",
    "bukatoko"
  ],
  "category": "tools",
  "desc": "Buka toko (buka chat grup & kirim pengumuman toko buka)",
  "usage": ".openstore [pesan]",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": true,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("store/openstore", __meta)
