// cr: Abdul MD — ported from Elysia Assistant V5 (rich/mathrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mathrich",
  "command": [
    "mathrich",
    "hitungcepat"
  ],
  "category": "rich",
  "desc": "Kuis hitung cepat 60 detik dengan combo skor & rekor",
  "usage": ".mathrich",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rich/mathrich", __meta)
