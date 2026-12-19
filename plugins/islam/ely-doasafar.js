// cr: Abdul MD — ported from Elysia Assistant V5 (islami/doasafar.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "doasafar",
  "command": [
    "doasafar"
  ],
  "category": "islam",
  "desc": "Doa bepergian jauh (Safar)",
  "usage": ".doasafar",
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
module.exports = __hm.plugin("islami/doasafar", __meta)
