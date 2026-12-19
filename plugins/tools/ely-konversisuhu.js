// cr: Abdul MD — ported from Elysia Assistant V5 (tools/konversisuhu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "konversisuhu",
  "command": [
    "konversisuhu",
    "suhu"
  ],
  "category": "tools",
  "desc": "Konversi suhu antara Celcius (C), Fahrenheit (F), Kelvin (K), Reamur (R)",
  "usage": ".konversisuhu <angka> <C|F|K|R>",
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
module.exports = __hm.plugin("tools/konversisuhu", __meta)
