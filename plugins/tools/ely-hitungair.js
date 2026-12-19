// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hitungair.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitungair",
  "command": [
    "hitungair"
  ],
  "category": "tools",
  "desc": "Hitung estimasi kebutuhan minum air putih harian dari berat badan",
  "usage": ".hitungair <berat_kg>",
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
module.exports = __hm.plugin("tools/hitungair", __meta)
