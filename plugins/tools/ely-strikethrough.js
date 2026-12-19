// cr: Abdul MD — ported from Elysia Assistant V5 (tools/strikethrough.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "strikethrough",
  "command": [
    "strikethrough",
    "strike"
  ],
  "category": "tools",
  "desc": "Tambah garis coret teks WhatsApp",
  "usage": ".strikethrough <teks>",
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
module.exports = __hm.plugin("tools/strikethrough", __meta)
