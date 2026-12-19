// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekbaik.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbaik",
  "command": [
    "cekbaik",
    "baik"
  ],
  "category": "fun",
  "desc": "Cek tingkat kebaikan (radar hiburan interaktif)",
  "usage": ".cekbaik [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekbaik", __meta)
