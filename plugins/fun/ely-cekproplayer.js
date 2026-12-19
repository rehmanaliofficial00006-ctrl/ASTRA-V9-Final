// cr: Abdul MD — ported from Elysia Assistant V5 (fun/cekproplayer.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekproplayer",
  "command": [
    "cekproplayer"
  ],
  "category": "fun",
  "desc": "Cek potensi pro player kamu",
  "usage": ".cekproplayer [nama]",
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
module.exports = __hm.plugin("fun/cekproplayer", __meta)
