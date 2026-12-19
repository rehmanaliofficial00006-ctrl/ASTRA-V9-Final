// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceklebay.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceklebay",
  "command": [
    "ceklebay",
    "lebay"
  ],
  "category": "fun",
  "desc": "Cek tingkat kelebayan (radar hiburan interaktif)",
  "usage": ".ceklebay [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceklebay", __meta)
