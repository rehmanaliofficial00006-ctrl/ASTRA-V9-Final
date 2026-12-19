// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cekoperator.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekoperator",
  "command": [
    "cekoperator",
    "operator"
  ],
  "category": "tools",
  "desc": "cekoperator",
  "usage": ".cekoperator",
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
module.exports = __hm.plugin("tools/cekoperator", __meta)
