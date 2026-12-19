// cr: Abdul MD — ported from Elysia Assistant V5 (islami/zakatmal.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "zakatmal",
  "command": [
    "zakatmal"
  ],
  "category": "islam",
  "desc": "Kalkulator Zakat Mal 2.5% (.zakatmal total_harta)",
  "usage": ".zakatmal",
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
module.exports = __hm.plugin("islami/zakatmal", __meta)
