// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatkatalog.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatkatalog",
  "command": [
    "buatkatalog"
  ],
  "category": "tools",
  "desc": "Format daftar produk menjadi katalog WhatsApp yang rapi",
  "usage": ".buatkatalog Judul | Item1:Harga1, Item2:Harga2",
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
module.exports = __hm.plugin("store/buatkatalog", __meta)
