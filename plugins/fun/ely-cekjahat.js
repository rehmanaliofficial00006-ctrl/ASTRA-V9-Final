// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekjahat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekjahat",
  "command": [
    "cekjahat",
    "jahat"
  ],
  "category": "fun",
  "desc": "Cek tingkat kejahatan (radar hiburan interaktif)",
  "usage": ".cekjahat [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekjahat", __meta)
