// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekrajin.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekrajin",
  "command": [
    "cekrajin",
    "rajin"
  ],
  "category": "fun",
  "desc": "Cek tingkat kerajinan (radar hiburan interaktif)",
  "usage": ".cekrajin [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekrajin", __meta)
