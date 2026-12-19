// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceknoob.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceknoob",
  "command": [
    "ceknoob"
  ],
  "category": "fun",
  "desc": "Cek tingkat kenooban (radar hiburan interaktif)",
  "usage": ".ceknoob [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceknoob", __meta)
