// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekcurang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekcurang",
  "command": [
    "cekcurang",
    "curang"
  ],
  "category": "fun",
  "desc": "Cek tingkat kecurangan (radar hiburan interaktif)",
  "usage": ".cekcurang [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekcurang", __meta)
