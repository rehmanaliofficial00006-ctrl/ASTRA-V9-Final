// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cektulus.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cektulus",
  "command": [
    "cektulus",
    "tulus"
  ],
  "category": "fun",
  "desc": "Cek tingkat ketulusan (radar hiburan interaktif)",
  "usage": ".cektulus [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cektulus", __meta)
