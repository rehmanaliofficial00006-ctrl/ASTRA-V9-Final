// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/rumuskimia.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rumuskimia",
  "command": [
    "rumuskimia"
  ],
  "category": "study",
  "desc": "Kumpulan rumus dasar Kimia",
  "usage": ".rumuskimia",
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
module.exports = __hm.plugin("edukasi/rumuskimia", __meta)
