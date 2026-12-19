// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceklapar.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceklapar",
  "command": [
    "ceklapar",
    "lapar",
    "hungry"
  ],
  "category": "fun",
  "desc": "Cek tingkat kelaparan (radar hiburan interaktif)",
  "usage": ".ceklapar [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceklapar", __meta)
