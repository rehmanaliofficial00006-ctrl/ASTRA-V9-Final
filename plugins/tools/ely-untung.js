// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/untung.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "untung",
  "command": ["untung2","hitunguntung"],
  "category": "tools",
  "desc": "Hitung margin keuntungan (.untung modal jual)",
  "usage": ".untung",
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
module.exports = __hm.plugin("kalkulator/untung", __meta)
