// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekprocastinator.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekprocastinator",
  "command": [
    "cekprocastinator",
    "procrastinator",
    "nunda"
  ],
  "category": "fun",
  "desc": "Cek tingkat kebiasaan menunda (radar hiburan interaktif)",
  "usage": ".cekprocastinator [@user / reply / nama]",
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
module.exports = __hm.plugin("cek/cekprocastinator", __meta)
