// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatperaturanstore.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatperaturanstore",
  "command": [
    "buatperaturanstore"
  ],
  "category": "tools",
  "desc": "Template peraturan order, pembayaran, dan garansi toko",
  "usage": ".buatperaturanstore [nama_toko]",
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
module.exports = __hm.plugin("store/buatperaturanstore", __meta)
