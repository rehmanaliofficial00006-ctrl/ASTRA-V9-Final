// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removeduplicate.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removeduplicate",
  "command": [
    "removeduplicate",
    "dupremove"
  ],
  "category": "tools",
  "desc": "Hapus karakter duplikat berurutan",
  "usage": ".removeduplicate <teks>",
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
module.exports = __hm.plugin("tools/removeduplicate", __meta)
