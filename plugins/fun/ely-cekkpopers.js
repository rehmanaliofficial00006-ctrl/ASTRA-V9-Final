// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekkpopers.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekkpopers",
  "command": [
    "cekkpopers",
    "kpopers",
    "kpop"
  ],
  "category": "fun",
  "desc": "Cek tingkat kadar kpopers (radar hiburan interaktif)",
  "usage": ".cekkpopers [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekkpopers", __meta)
