// cr: Abdul MD — ported from Elysia Assistant V5 (islami/rukunislam.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rukunislam",
  "command": [
    "rukunislam"
  ],
  "category": "islam",
  "desc": "Daftar 5 Rukun Islam",
  "usage": ".rukunislam",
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
module.exports = __hm.plugin("islami/rukunislam", __meta)
