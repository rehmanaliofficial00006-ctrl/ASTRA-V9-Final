// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksigma.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksigma",
  "command": [
    "ceksigma",
    "sigma"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesigmaan (radar hiburan interaktif)",
  "usage": ".ceksigma [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksigma", __meta)
