// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekimut.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekimut",
  "command": [
    "cekimut",
    "imut"
  ],
  "category": "fun",
  "desc": "Cek tingkat keimutan (radar hiburan interaktif)",
  "usage": ".cekimut [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekimut", __meta)
