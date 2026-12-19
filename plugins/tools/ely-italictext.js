// cr: Abdul MD — ported from Elysia Assistant V5 (tools/italictext.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "italictext",
  "command": [
    "italictext",
    "italict"
  ],
  "category": "tools",
  "desc": "Tambah format miring WhatsApp",
  "usage": ".italictext <teks>",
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
module.exports = __hm.plugin("tools/italictext", __meta)
