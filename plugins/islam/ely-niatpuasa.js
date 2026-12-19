// cr: Abdul MD — ported from Elysia Assistant V5 (islami/niatpuasa.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "niatpuasa",
  "command": [
    "niatpuasa"
  ],
  "category": "islam",
  "desc": "Bacaan niat puasa Ramadhan",
  "usage": ".niatpuasa",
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
module.exports = __hm.plugin("islami/niatpuasa", __meta)
