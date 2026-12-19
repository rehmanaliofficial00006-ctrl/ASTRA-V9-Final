// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksirik.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksirik",
  "command": [
    "ceksirik",
    "sirik"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesirikan (radar hiburan interaktif)",
  "usage": ".ceksirik [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksirik", __meta)
