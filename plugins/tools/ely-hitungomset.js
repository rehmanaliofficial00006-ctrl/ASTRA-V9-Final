// cr: Abdul MD — ported from Elysia Assistant V5 (store/hitungomset.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitungomset",
  "command": [
    "hitungomset"
  ],
  "category": "tools",
  "desc": "Pecah target omset bulanan jadi target harian, mingguan, dan unit terjual",
  "usage": ".hitungomset <target_bulanan> <harga_produk>",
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
module.exports = __hm.plugin("store/hitungomset", __meta)
