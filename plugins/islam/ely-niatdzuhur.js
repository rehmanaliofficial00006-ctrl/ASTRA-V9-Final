// cr: Abdul MD — ported from Elysia Assistant V5 (islami/niatdzuhur.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "niatdzuhur",
  "command": [
    "niatdzuhur"
  ],
  "category": "islam",
  "desc": "Bacaan niat sholat Dzuhur",
  "usage": ".niatdzuhur",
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
module.exports = __hm.plugin("islami/niatdzuhur", __meta)
