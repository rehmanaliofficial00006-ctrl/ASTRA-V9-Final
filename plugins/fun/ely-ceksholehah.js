// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksholehah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksholehah",
  "command": [
    "ceksholehah",
    "sholehah"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesholehahan (radar hiburan interaktif)",
  "usage": ".ceksholehah [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksholehah", __meta)
