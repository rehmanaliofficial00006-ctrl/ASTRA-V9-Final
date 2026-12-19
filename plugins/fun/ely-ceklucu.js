// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceklucu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceklucu",
  "command": [
    "ceklucu",
    "lucu"
  ],
  "category": "fun",
  "desc": "Cek tingkat kelucuan (radar hiburan interaktif)",
  "usage": ".ceklucu [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceklucu", __meta)
