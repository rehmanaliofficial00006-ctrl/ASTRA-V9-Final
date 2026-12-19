// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekintrovert.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekintrovert",
  "command": [
    "cekintrovert",
    "introvert"
  ],
  "category": "fun",
  "desc": "Cek tingkat keintrovertan (radar hiburan interaktif)",
  "usage": ".cekintrovert [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekintrovert", __meta)
