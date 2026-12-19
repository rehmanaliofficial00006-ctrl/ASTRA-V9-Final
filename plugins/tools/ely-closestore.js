// cr: Abdul MD — ported from Elysia Assistant V5 (store/closestore.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "closestore",
  "command": [
    "closestore",
    "tutuptoko"
  ],
  "category": "tools",
  "desc": "Tutup toko (tutup chat grup & kirim pengumuman toko tutup)",
  "usage": ".closestore [pesan]",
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
module.exports = __hm.plugin("store/closestore", __meta)
