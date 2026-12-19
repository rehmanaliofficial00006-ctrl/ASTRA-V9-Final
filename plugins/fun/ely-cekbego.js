// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekbego.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbego",
  "command": [
    "cekbego"
  ],
  "category": "fun",
  "desc": "Cek tingkat kebegoan (radar hiburan interaktif)",
  "usage": ".cekbego [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekbego", __meta)
