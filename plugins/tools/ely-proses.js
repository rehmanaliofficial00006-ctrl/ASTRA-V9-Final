// cr: Abdul MD — ported from Elysia Assistant V5 (store/proses.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "proses",
  "command": [
    "proses",
    "p"
  ],
  "category": "tools",
  "desc": "Kirim status transaksi sedang diproses (reply pesan buyer)",
  "usage": ".proses [catatan]",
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
module.exports = __hm.plugin("store/proses", __meta)
