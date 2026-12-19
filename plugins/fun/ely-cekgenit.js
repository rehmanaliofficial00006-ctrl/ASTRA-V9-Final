// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekgenit.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekgenit",
  "command": [
    "cekgenit",
    "genit"
  ],
  "category": "fun",
  "desc": "Cek tingkat kegenitan (radar hiburan interaktif)",
  "usage": ".cekgenit [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekgenit", __meta)
