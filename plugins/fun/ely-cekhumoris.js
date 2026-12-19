// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekhumoris.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekhumoris",
  "command": [
    "cekhumoris",
    "humoris"
  ],
  "category": "fun",
  "desc": "Cek tingkat kehumorisan (radar hiburan interaktif)",
  "usage": ".cekhumoris [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekhumoris", __meta)
