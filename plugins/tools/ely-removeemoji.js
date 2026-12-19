// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removeemoji.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removeemoji",
  "command": [
    "removeemoji",
    "stripenemoji"
  ],
  "category": "tools",
  "desc": "Hapus emoji dari teks",
  "usage": ".removeemoji <teks>",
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
module.exports = __hm.plugin("tools/removeemoji", __meta)
