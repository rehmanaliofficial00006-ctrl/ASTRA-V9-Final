// cr: Abdul MD — ported from Elysia Assistant V5 (islami/doakeluar.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "doakeluar",
  "command": [
    "doakeluar"
  ],
  "category": "islam",
  "desc": "Doa keluar rumah beserta artinya",
  "usage": ".doakeluar",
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
module.exports = __hm.plugin("islami/doakeluar", __meta)
