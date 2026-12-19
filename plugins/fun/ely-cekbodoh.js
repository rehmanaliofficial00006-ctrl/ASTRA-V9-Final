// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekbodoh.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbodoh",
  "command": [
    "cekbodoh"
  ],
  "category": "fun",
  "desc": "Cek tingkat kebodohan (radar hiburan interaktif)",
  "usage": ".cekbodoh [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekbodoh", __meta)
