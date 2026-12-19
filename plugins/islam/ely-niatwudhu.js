// cr: Abdul MD — ported from Elysia Assistant V5 (islami/niatwudhu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "niatwudhu",
  "command": [
    "niatwudhu"
  ],
  "category": "islam",
  "desc": "Bacaan niat wudhu lengkap",
  "usage": ".niatwudhu",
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
module.exports = __hm.plugin("islami/niatwudhu", __meta)
