// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekpendendam.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekpendendam",
  "command": [
    "cekpendendam",
    "pendendam"
  ],
  "category": "fun",
  "desc": "Cek tingkat kependendaman (radar hiburan interaktif)",
  "usage": ".cekpendendam [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekpendendam", __meta)
