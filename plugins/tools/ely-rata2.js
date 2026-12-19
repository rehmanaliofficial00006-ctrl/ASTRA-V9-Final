// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/rata2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rata2",
  "command": [
    "rata2"
  ],
  "category": "tools",
  "desc": "Hitung nilai rata-rata dari daftar angka",
  "usage": ".rata2",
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
module.exports = __hm.plugin("kalkulator/rata2", __meta)
