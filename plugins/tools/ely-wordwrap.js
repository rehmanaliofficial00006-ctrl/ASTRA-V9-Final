// cr: Abdul MD — ported from Elysia Assistant V5 (tools/wordwrap.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "wordwrap",
  "command": [
    "wordwrap",
    "wrap"
  ],
  "category": "tools",
  "desc": "Bungkus teks per N karakter (teks|N)",
  "usage": ".wordwrap <teks>",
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
module.exports = __hm.plugin("tools/wordwrap", __meta)
