// cr: Abdul MD — ported from Elysia Assistant V5 (crypto/elysprice.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "elysprice",
  "command": [
    "elysprice"
  ],
  "category": "tools",
  "desc": "Cek harga & grafik cepat koin ELYS",
  "usage": ".elysprice",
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
module.exports = __hm.plugin("crypto/elysprice", __meta)
