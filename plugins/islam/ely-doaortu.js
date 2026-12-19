// cr: Abdul MD — ported from Elysia Assistant V5 (islami/doaortu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "doaortu",
  "command": [
    "doaortu"
  ],
  "category": "islam",
  "desc": "Doa untuk kedua orang tua",
  "usage": ".doaortu",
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
module.exports = __hm.plugin("islami/doaortu", __meta)
