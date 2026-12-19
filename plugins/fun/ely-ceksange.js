// cr: Abdul MD — ported from Elysia Assistant V5 (cek/ceksange.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksange",
  "command": [
    "ceksange"
  ],
  "category": "fun",
  "desc": "Cek tingkat kadar sange (radar hiburan interaktif)",
  "usage": ".ceksange [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/ceksange", __meta)
