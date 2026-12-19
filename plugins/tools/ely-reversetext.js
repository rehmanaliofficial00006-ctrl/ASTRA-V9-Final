// cr: Abdul MD — ported from Elysia Assistant V5 (tools/reversetext.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "reversetext",
  "command": ["reversetext","rev"],
  "category": "tools",
  "desc": "Balik urutan teks",
  "usage": ".reversetext <teks>",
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
module.exports = __hm.plugin("tools/reversetext", __meta)
