// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceknakal.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceknakal",
  "command": [
    "ceknakal",
    "nakal"
  ],
  "category": "fun",
  "desc": "Cek tingkat kenakalan (radar hiburan interaktif)",
  "usage": ".ceknakal [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceknakal", __meta)
