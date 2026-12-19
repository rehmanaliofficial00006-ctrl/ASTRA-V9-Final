// cr: Abdul MD — ported from Elysia Assistant V5 (tools/onlyletter.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "onlyletter",
  "command": [
    "onlyletter",
    "hurufin"
  ],
  "category": "tools",
  "desc": "Ambil hanya huruf dari teks",
  "usage": ".onlyletter <teks>",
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
module.exports = __hm.plugin("tools/onlyletter", __meta)
