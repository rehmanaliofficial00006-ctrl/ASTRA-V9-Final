// cr: Abdul MD — ported from Elysia Assistant V5 (islami/niatisya.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "niatisya",
  "command": [
    "niatisya"
  ],
  "category": "islam",
  "desc": "Bacaan niat sholat Isya",
  "usage": ".niatisya",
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
module.exports = __hm.plugin("islami/niatisya", __meta)
