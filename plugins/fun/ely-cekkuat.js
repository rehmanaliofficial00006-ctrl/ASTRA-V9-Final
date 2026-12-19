// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekkuat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekkuat",
  "command": [
    "cekkuat",
    "kuat"
  ],
  "category": "fun",
  "desc": "Cek tingkat kekuatan (radar hiburan interaktif)",
  "usage": ".cekkuat [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekkuat", __meta)
