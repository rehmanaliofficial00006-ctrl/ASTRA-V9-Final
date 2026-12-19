// cr: Abdul MD — ported from Elysia Assistant V5 (store/buattesti.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buattesti",
  "command": [
    "buattesti"
  ],
  "category": "tools",
  "desc": "Format pesan testimoni transaksi rapi untuk channel/grup",
  "usage": ".buattesti produk | nominal | catatan",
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
module.exports = __hm.plugin("store/buattesti", __meta)
