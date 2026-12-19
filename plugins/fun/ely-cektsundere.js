// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cektsundere.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cektsundere",
  "command": [
    "cektsundere",
    "tsundere"
  ],
  "category": "fun",
  "desc": "Cek tingkat kadar tsundere (radar hiburan interaktif)",
  "usage": ".cektsundere [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cektsundere", __meta)
