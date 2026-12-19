// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekmesum.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekmesum",
  "command": [
    "cekmesum",
    "mesum"
  ],
  "category": "fun",
  "desc": "Cek tingkat kemesuman (radar hiburan interaktif)",
  "usage": ".cekmesum [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekmesum", __meta)
