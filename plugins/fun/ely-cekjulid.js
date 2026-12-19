// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekjulid.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekjulid",
  "command": [
    "cekjulid",
    "julid"
  ],
  "category": "fun",
  "desc": "Cek tingkat kejulidan (radar hiburan interaktif)",
  "usage": ".cekjulid [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekjulid", __meta)
