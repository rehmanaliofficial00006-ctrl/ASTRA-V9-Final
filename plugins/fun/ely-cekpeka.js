// cr: Abdul MD — ported from Elysia Assistant V5 (fun/cekpeka.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekpeka",
  "command": [
    "cekpeka"
  ],
  "category": "fun",
  "desc": "Cek seberapa peka kamu",
  "usage": ".cekpeka [nama]",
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
module.exports = __hm.plugin("fun/cekpeka", __meta)
