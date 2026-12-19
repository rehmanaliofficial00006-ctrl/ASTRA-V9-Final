// cr: Abdul MD — ported from Elysia Assistant V5 (tools/numberlines.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "numberlines",
  "command": [
    "numberlines"
  ],
  "category": "tools",
  "desc": "Beri nomor otomatis di setiap baris teks",
  "usage": ".numberlines",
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
module.exports = __hm.plugin("tools/numberlines", __meta)
