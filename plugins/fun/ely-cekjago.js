// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekjago.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekjago",
  "command": [
    "cekjago",
    "jago"
  ],
  "category": "fun",
  "desc": "Cek tingkat kejagoan (radar hiburan interaktif)",
  "usage": ".cekjago [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekjago", __meta)
