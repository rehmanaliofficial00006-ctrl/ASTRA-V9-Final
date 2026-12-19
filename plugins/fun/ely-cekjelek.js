// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekjelek.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekjelek",
  "command": [
    "cekjelek"
  ],
  "category": "fun",
  "desc": "Cek tingkat kejelekan (radar hiburan interaktif)",
  "usage": ".cekjelek [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekjelek", __meta)
