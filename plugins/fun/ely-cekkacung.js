// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekkacung.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekkacung",
  "command": [
    "cekkacung",
    "kacung"
  ],
  "category": "fun",
  "desc": "Cek tingkat kekacungan (radar hiburan interaktif)",
  "usage": ".cekkacung [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekkacung", __meta)
