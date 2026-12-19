// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceklemot.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceklemot",
  "command": [
    "ceklemot",
    "lemot"
  ],
  "category": "fun",
  "desc": "Cek tingkat kelemotan (radar hiburan interaktif)",
  "usage": ".ceklemot [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceklemot", __meta)
