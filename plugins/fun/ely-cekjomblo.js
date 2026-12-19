// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekjomblo.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekjomblo",
  "command": [
    "cekjomblo",
    "jomblo"
  ],
  "category": "fun",
  "desc": "Cek tingkat kejombloan (radar hiburan interaktif)",
  "usage": ".cekjomblo [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekjomblo", __meta)
