// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksexy.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksexy",
  "command": [
    "ceksexy",
    "sexy",
    "hot"
  ],
  "category": "fun",
  "desc": "Cek tingkat keseksian (radar hiburan interaktif)",
  "usage": ".ceksexy [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksexy", __meta)
