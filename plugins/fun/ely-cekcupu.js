// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekcupu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekcupu",
  "command": [
    "cekcupu"
  ],
  "category": "fun",
  "desc": "Cek tingkat kecupuan (radar hiburan interaktif)",
  "usage": ".cekcupu [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekcupu", __meta)
