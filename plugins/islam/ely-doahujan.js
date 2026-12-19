// cr: Abdul MD — ported from Elysia Assistant V5 (islami/doahujan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "doahujan",
  "command": [
    "doahujan"
  ],
  "category": "islam",
  "desc": "Doa ketika turun hujan",
  "usage": ".doahujan",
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
module.exports = __hm.plugin("islami/doahujan", __meta)
