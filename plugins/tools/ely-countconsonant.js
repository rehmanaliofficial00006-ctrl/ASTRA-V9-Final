// cr: Abdul MD — ported from Elysia Assistant V5 (tools/countconsonant.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "countconsonant",
  "command": [
    "countconsonant",
    "hitungkonsonan"
  ],
  "category": "tools",
  "desc": "Hitung huruf konsonan",
  "usage": ".countconsonant <teks>",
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
module.exports = __hm.plugin("tools/countconsonant", __meta)
