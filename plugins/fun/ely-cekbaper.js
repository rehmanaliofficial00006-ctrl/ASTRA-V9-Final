// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekbaper.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbaper",
  "command": [
    "cekbaper",
    "baper"
  ],
  "category": "fun",
  "desc": "Cek tingkat kebaperan (radar hiburan interaktif)",
  "usage": ".cekbaper [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekbaper", __meta)
