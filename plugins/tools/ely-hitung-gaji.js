// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hitung-gaji.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitung-gaji",
  "command": [
    "hitung-gaji",
    "gajiperjam"
  ],
  "category": "tools",
  "desc": "Estimasi gaji per jam",
  "usage": ".hitung-gaji",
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
module.exports = __hm.plugin("tools/hitung-gaji", __meta)
