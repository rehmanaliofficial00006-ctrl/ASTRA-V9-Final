// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksial.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksial",
  "command": [
    "ceksial",
    "sial",
    "apes"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesialan (radar hiburan interaktif)",
  "usage": ".ceksial [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksial", __meta)
