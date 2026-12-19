// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/vitamininfo.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vitamininfo",
  "command": [
    "vitamininfo"
  ],
  "category": "study",
  "desc": "Fungsi vitamin utama bagi tubuh",
  "usage": ".vitamininfo",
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
module.exports = __hm.plugin("edukasi/vitamininfo", __meta)
