// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekngeselin.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekngeselin",
  "command": [
    "cekngeselin",
    "ngeselin"
  ],
  "category": "fun",
  "desc": "Cek tingkat kengeselan (radar hiburan interaktif)",
  "usage": ".cekngeselin [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekngeselin", __meta)
