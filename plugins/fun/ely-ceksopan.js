// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksopan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksopan",
  "command": [
    "ceksopan",
    "sopan"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesopanan (radar hiburan interaktif)",
  "usage": ".ceksopan [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksopan", __meta)
