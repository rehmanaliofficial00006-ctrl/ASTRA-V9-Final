// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekmunafik.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekmunafik",
  "command": [
    "cekmunafik",
    "munafik"
  ],
  "category": "fun",
  "desc": "Cek tingkat kemunafikan (radar hiburan interaktif)",
  "usage": ".cekmunafik [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekmunafik", __meta)
