// cr: Abdul MD — ported from Elysia Assistant V5 (fun/cekmental.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekmental",
  "command": [
    "cekmental"
  ],
  "category": "fun",
  "desc": "Cek kekuatan mental hari ini",
  "usage": ".cekmental [nama]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("fun/cekmental", __meta)
