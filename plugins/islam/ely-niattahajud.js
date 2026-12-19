// cr: Abdul MD — ported from Elysia Assistant V5 (islami/niattahajud.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "niattahajud",
  "command": [
    "niattahajud"
  ],
  "category": "islam",
  "desc": "Bacaan niat sholat Tahajud",
  "usage": ".niattahajud",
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
module.exports = __hm.plugin("islami/niattahajud", __meta)
