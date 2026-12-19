// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removeemojifull.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removeemojifull",
  "command": [
    "removeemojifull",
    "stripemoji2"
  ],
  "category": "tools",
  "desc": "Hapus emoji & simbol",
  "usage": ".removeemojifull <teks>",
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
module.exports = __hm.plugin("tools/removeemojifull", __meta)
