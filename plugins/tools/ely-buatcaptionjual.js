// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatcaptionjual.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatcaptionjual",
  "command": [
    "buatcaptionjual"
  ],
  "category": "tools",
  "desc": "Generator caption jualan menarik untuk WA Story / IG / TikTok",
  "usage": ".buatcaptionjual produk | keunggulan | harga",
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
module.exports = __hm.plugin("store/buatcaptionjual", __meta)
