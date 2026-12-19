// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/hurufjepang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hurufjepang",
  "command": [
    "hurufjepang"
  ],
  "category": "study",
  "desc": "Pengenalan huruf Jepang (Hiragana & Katakana)",
  "usage": ".hurufjepang",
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
module.exports = __hm.plugin("edukasi/hurufjepang", __meta)
