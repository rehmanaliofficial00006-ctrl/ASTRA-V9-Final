// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksultan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksultan",
  "command": [
    "ceksultan",
    "sultan"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesultanan (radar hiburan interaktif)",
  "usage": ".ceksultan [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksultan", __meta)
