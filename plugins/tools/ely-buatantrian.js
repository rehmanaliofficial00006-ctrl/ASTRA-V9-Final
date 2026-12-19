// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatantrian.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatantrian",
  "command": [
    "buatantrian"
  ],
  "category": "tools",
  "desc": "Format nomor antrian pesanan untuk buyer",
  "usage": ".buatantrian nomor | nama | pesanan",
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
module.exports = __hm.plugin("store/buatantrian", __meta)
