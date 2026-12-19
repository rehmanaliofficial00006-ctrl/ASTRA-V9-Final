// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/jsoncheck.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jsoncheck",
  "command": [
    "jsoncheck"
  ],
  "category": "tools",
  "desc": "Validasi sintaks JSON",
  "usage": ".jsoncheck <input>",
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
module.exports = __hm.plugin("devtools/jsoncheck", __meta)
