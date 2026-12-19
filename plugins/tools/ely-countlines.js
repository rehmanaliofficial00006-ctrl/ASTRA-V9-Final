// cr: Abdul MD — ported from Elysia Assistant V5 (tools/countlines.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "countlines",
  "command": [
    "countlines",
    "hitungbaris",
    "linecount"
  ],
  "category": "tools",
  "desc": "Hitung jumlah baris",
  "usage": ".countlines <teks>",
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
module.exports = __hm.plugin("tools/countlines", __meta)
