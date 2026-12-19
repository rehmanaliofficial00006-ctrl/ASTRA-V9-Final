// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekoverpower.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekoverpower",
  "command": [
    "cekoverpower",
    "overpower",
    "op"
  ],
  "category": "fun",
  "desc": "Cek tingkat level overpower (radar hiburan interaktif)",
  "usage": ".cekoverpower [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekoverpower", __meta)
