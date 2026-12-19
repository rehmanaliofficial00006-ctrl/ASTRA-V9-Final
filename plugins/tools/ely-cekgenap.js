// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cekgenap.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekgenap",
  "command": [
    "cekgenap",
    "genapganjil",
    "genap"
  ],
  "category": "tools",
  "desc": "Cek genap/ganjil",
  "usage": ".cekgenap 4",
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
module.exports = __hm.plugin("tools/cekgenap", __meta)
