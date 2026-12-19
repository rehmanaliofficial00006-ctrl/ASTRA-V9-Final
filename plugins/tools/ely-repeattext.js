// cr: Abdul MD — ported from Elysia Assistant V5 (tools/repeattext.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "repeattext",
  "command": [
    "repeattext"
  ],
  "category": "tools",
  "desc": "Ulangi teks beberapa kali (.repeattext 5 Halo)",
  "usage": ".repeattext",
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
module.exports = __hm.plugin("tools/repeattext", __meta)
