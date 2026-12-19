// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cektinggi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cektinggi",
  "command": [
    "cektinggi",
    "tinggi",
    "tall"
  ],
  "category": "fun",
  "desc": "Meteran laser cek tinggi badan random",
  "usage": ".cektinggi [@tag/nama]",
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
module.exports = __hm.plugin("cek/cektinggi", __meta)
