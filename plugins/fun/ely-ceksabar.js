// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksabar.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksabar",
  "command": [
    "ceksabar",
    "sabar"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesabaran (radar hiburan interaktif)",
  "usage": ".ceksabar [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksabar", __meta)
