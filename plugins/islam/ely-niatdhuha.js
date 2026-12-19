// cr: Abdul MD — ported from Elysia Assistant V5 (islami/niatdhuha.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "niatdhuha",
  "command": [
    "niatdhuha"
  ],
  "category": "islam",
  "desc": "Bacaan niat sholat Dhuha",
  "usage": ".niatdhuha",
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
module.exports = __hm.plugin("islami/niatdhuha", __meta)
