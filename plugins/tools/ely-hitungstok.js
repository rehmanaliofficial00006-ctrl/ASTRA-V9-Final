// cr: Abdul MD — ported from Elysia Assistant V5 (store/hitungstok.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitungstok",
  "command": [
    "hitungstok"
  ],
  "category": "tools",
  "desc": "Estimasi berapa hari stok habis dan titik restock (reorder point)",
  "usage": ".hitungstok <sisa_stok> <rata_jual_per_hari> [lead_time_hari]",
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
module.exports = __hm.plugin("store/hitungstok", __meta)
