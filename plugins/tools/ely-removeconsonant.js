// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removeconsonant.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removeconsonant",
  "command": [
    "removeconsonant",
    "hapuskonsonan"
  ],
  "category": "tools",
  "desc": "Hapus huruf konsonan dari teks",
  "usage": ".removeconsonant <teks>",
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
module.exports = __hm.plugin("tools/removeconsonant", __meta)
