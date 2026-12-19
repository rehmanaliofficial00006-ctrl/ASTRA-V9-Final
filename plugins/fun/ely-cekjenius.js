// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekjenius.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekjenius",
  "command": [
    "cekjenius",
    "jenius"
  ],
  "category": "fun",
  "desc": "Cek tingkat kejeniusan (radar hiburan interaktif)",
  "usage": ".cekjenius [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekjenius", __meta)
