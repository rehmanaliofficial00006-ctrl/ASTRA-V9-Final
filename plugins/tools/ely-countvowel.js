// cr: Abdul MD — ported from Elysia Assistant V5 (tools/countvowel.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "countvowel",
  "command": [
    "countvowel",
    "hitungvokal"
  ],
  "category": "tools",
  "desc": "Hitung huruf vokal",
  "usage": ".countvowel <teks>",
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
module.exports = __hm.plugin("tools/countvowel", __meta)
