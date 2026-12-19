// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cektolol.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cektolol",
  "command": [
    "cektolol"
  ],
  "category": "fun",
  "desc": "Cek tingkat ketololan (radar hiburan interaktif)",
  "usage": ".cektolol [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cektolol", __meta)
