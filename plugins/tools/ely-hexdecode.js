// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hexdecode.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hexdecode",
  "command": [
    "hexdecode",
    "fromhex"
  ],
  "category": "tools",
  "desc": "Decode heksadesimal ke teks",
  "usage": ".hexdecode <teks>",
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
module.exports = __hm.plugin("tools/hexdecode", __meta)
