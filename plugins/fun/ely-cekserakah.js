// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekserakah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekserakah",
  "command": [
    "cekserakah",
    "serakah"
  ],
  "category": "fun",
  "desc": "Cek tingkat keserakahan (radar hiburan interaktif)",
  "usage": ".cekserakah [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekserakah", __meta)
