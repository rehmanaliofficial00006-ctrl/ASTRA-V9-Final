// cr: Abdul MD — ported from Elysia Assistant V5 (premium/ambulk.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ambulk",
  "command": [
    "ambulk",
    "ambulkprem"
  ],
  "category": "premium",
  "desc": "Klaim otomatis akun Alight Motion Premium menggunakan temp-mail",
  "usage": ".ambulk [jumlah]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": true,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("premium/ambulk", __meta)
