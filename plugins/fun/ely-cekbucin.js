// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekbucin.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbucin",
  "command": [
    "cekbucin",
    "bucin"
  ],
  "category": "fun",
  "desc": "Cek tingkat kebucinan (radar hiburan interaktif)",
  "usage": ".cekbucin [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekbucin", __meta)
