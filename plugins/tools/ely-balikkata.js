// cr: Abdul MD — ported from Elysia Assistant V5 (tools/balikkata.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "balikkata",
  "command": ["balikkata"],
  "category": "tools",
  "desc": "Balik kata per huruf",
  "usage": ".balikkata halo",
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
module.exports = __hm.plugin("tools/balikkata", __meta)
