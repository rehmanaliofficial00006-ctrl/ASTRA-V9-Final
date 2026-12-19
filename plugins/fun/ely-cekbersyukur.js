// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekbersyukur.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbersyukur",
  "command": [
    "cekbersyukur",
    "bersyukur"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesyukuran (radar hiburan interaktif)",
  "usage": ".cekbersyukur [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekbersyukur", __meta)
