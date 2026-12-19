// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekotaku.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekotaku",
  "command": [
    "cekotaku",
    "otaku"
  ],
  "category": "fun",
  "desc": "Cek tingkat kadar otaku (radar hiburan interaktif)",
  "usage": ".cekotaku [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekotaku", __meta)
