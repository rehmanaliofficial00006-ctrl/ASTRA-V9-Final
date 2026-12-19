// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekganteng.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekganteng",
  "command": [
    "cekganteng",
    "ganteng"
  ],
  "category": "fun",
  "desc": "Cek tingkat kegantengan (radar hiburan interaktif)",
  "usage": ".cekganteng [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekganteng", __meta)
