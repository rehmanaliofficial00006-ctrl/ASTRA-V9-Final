// cr: Abdul MD — ported from Elysia Assistant V5 (tools/vaporwave.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vaporwave",
  "command": [
    "vaporwave",
    "vapor"
  ],
  "category": "tools",
  "desc": "Teks gaya vaporwave (fullwidth)",
  "usage": ".vaporwave <teks>",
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
module.exports = __hm.plugin("tools/vaporwave", __meta)
