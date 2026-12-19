// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekbahagia.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbahagia",
  "command": [
    "cekbahagia",
    "bahagia"
  ],
  "category": "fun",
  "desc": "Cek tingkat kebahagiaan (radar hiburan interaktif)",
  "usage": ".cekbahagia [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekbahagia", __meta)
