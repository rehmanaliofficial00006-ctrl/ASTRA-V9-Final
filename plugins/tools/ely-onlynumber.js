// cr: Abdul MD — ported from Elysia Assistant V5 (tools/onlynumber.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "onlynumber",
  "command": [
    "onlynumber",
    "angkain"
  ],
  "category": "tools",
  "desc": "Ambil hanya angka dari teks",
  "usage": ".onlynumber <teks>",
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
module.exports = __hm.plugin("tools/onlynumber", __meta)
