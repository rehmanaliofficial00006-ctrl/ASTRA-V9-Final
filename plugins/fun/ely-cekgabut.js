// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekgabut.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekgabut",
  "command": [
    "cekgabut",
    "gabut"
  ],
  "category": "fun",
  "desc": "Cek tingkat kegabutan (radar hiburan interaktif)",
  "usage": ".cekgabut [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekgabut", __meta)
