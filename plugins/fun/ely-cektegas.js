// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cektegas.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cektegas",
  "command": [
    "cektegas",
    "tegas"
  ],
  "category": "fun",
  "desc": "Cek tingkat ketegasan (radar hiburan interaktif)",
  "usage": ".cektegas [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cektegas", __meta)
