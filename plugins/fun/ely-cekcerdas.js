// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekcerdas.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekcerdas",
  "command": [
    "cekcerdas",
    "cerdas"
  ],
  "category": "fun",
  "desc": "Cek tingkat kecerdasan (radar hiburan interaktif)",
  "usage": ".cekcerdas [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekcerdas", __meta)
