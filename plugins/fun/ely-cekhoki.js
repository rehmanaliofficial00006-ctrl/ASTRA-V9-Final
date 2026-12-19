// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekhoki.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekhoki",
  "command": [
    "cekhoki",
    "hoki"
  ],
  "category": "fun",
  "desc": "Cek tingkat keberuntungan (radar hiburan interaktif)",
  "usage": ".cekhoki [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekhoki", __meta)
