// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekpemberani.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekpemberani",
  "command": [
    "cekpemberani",
    "pemberani"
  ],
  "category": "fun",
  "desc": "Cek tingkat keberanian (radar hiburan interaktif)",
  "usage": ".cekpemberani [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekpemberani", __meta)
