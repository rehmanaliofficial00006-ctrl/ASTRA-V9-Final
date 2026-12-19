// cr: Abdul MD — ported from Elysia Assistant V5 (islami/doamasukrumah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "doamasukrumah",
  "command": [
    "doamasukrumah"
  ],
  "category": "islam",
  "desc": "Doa masuk rumah beserta artinya",
  "usage": ".doamasukrumah",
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
module.exports = __hm.plugin("islami/doamasukrumah", __meta)
