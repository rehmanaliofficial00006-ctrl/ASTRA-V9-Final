// cr: Abdul MD — ported from Elysia Assistant V5 (islami/doatidur.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "doatidur",
  "command": [
    "doatidur"
  ],
  "category": "islam",
  "desc": "Doa sebelum tidur beserta artinya",
  "usage": ".doatidur",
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
module.exports = __hm.plugin("islami/doatidur", __meta)
