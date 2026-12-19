// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekromantis.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekromantis",
  "command": [
    "cekromantis"
  ],
  "category": "fun",
  "desc": "Cek tingkat keromantisan (radar hiburan interaktif)",
  "usage": ".cekromantis [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekromantis", __meta)
