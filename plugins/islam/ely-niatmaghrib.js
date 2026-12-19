// cr: Abdul MD — ported from Elysia Assistant V5 (islami/niatmaghrib.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "niatmaghrib",
  "command": [
    "niatmaghrib"
  ],
  "category": "islam",
  "desc": "Bacaan niat sholat Maghrib",
  "usage": ".niatmaghrib",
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
module.exports = __hm.plugin("islami/niatmaghrib", __meta)
