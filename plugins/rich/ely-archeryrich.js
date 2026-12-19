// cr: Abdul MD — ported from Elysia Assistant V5 (rich/archeryrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "archeryrich",
  "command": [
    "archeryrich",
    "panahan",
    "archery"
  ],
  "category": "rich",
  "desc": "Bidik & lepaskan panah ke papan target bergerak (10 anak panah)",
  "usage": ".archeryrich",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rich/archeryrich", __meta)
