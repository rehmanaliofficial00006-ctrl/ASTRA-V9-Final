// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekramah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekramah",
  "command": [
    "cekramah",
    "ramah"
  ],
  "category": "fun",
  "desc": "Cek tingkat keramahan (radar hiburan interaktif)",
  "usage": ".cekramah [@user / reply / nama]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("cek/cekramah", __meta)
