// cr: Abdul MD — ported from Elysia Assistant V5 (tools/bagikelompok.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bagikelompok",
  "command": [
    "bagikelompok"
  ],
  "category": "tools",
  "desc": "Bagi daftar nama menjadi N kelompok secara acak dan merata",
  "usage": ".bagikelompok <jumlah_kelompok> | nama1, nama2, nama3, ...",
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
module.exports = __hm.plugin("tools/bagikelompok", __meta)
