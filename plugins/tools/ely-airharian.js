// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/airharian.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "airharian",
  "command": [
    "airharian"
  ],
  "category": "tools",
  "desc": "Hitung kebutuhan minum air per hari (.airharian berat_kg)",
  "usage": ".airharian",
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
module.exports = __hm.plugin("kalkulator/airharian", __meta)
