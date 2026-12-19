// cr: Abdul MD — ported from Elysia Assistant V5 (tools/monotext.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "monotext",
  "command": [
    "monotext",
    "mono"
  ],
  "category": "tools",
  "desc": "Tambah format monospace WhatsApp",
  "usage": ".monotext <teks>",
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
module.exports = __hm.plugin("tools/monotext", __meta)
