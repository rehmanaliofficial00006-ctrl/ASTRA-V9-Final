// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekgalak.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekgalak",
  "command": [
    "cekgalak",
    "galak"
  ],
  "category": "fun",
  "desc": "Cek tingkat kegalakan (radar hiburan interaktif)",
  "usage": ".cekgalak [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekgalak", __meta)
