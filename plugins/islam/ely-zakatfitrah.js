// cr: Abdul MD — ported from Elysia Assistant V5 (islami/zakatfitrah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "zakatfitrah",
  "command": [
    "zakatfitrah"
  ],
  "category": "islam",
  "desc": "Kalkulator Zakat Fitrah (.zakatfitrah jumlah_orang)",
  "usage": ".zakatfitrah",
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
module.exports = __hm.plugin("islami/zakatfitrah", __meta)
