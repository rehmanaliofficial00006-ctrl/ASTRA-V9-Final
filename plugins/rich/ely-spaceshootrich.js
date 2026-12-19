// cr: Abdul MD — ported from Elysia Assistant V5 (rich/spaceshootrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "spaceshootrich",
  "command": ["spaceshootrich","galaxyshoot"],
  "category": "rich",
  "desc": "Tembak gelombang pesawat alien dengan kontrol sentuh halus",
  "usage": ".spaceshootrich",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rich/spaceshootrich", __meta)
