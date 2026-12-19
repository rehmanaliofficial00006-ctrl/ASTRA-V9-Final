// cr: Abdul MD — ported from Elysia Assistant V5 (tools/konversipanjang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "konversipanjang",
  "command": [
    "konversipanjang"
  ],
  "category": "tools",
  "desc": "Konversi satuan panjang (km, m, cm, mm, inch, ft, mile)",
  "usage": ".konversipanjang <angka> <satuan>",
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
module.exports = __hm.plugin("tools/konversipanjang", __meta)
