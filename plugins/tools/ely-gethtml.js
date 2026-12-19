// cr: Abdul MD — ported from Elysia Assistant V5 (tools/gethtml.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "gethtml",
  "command": [
    "gethtml",
    "html",
    "sourcehtml",
    "getcode"
  ],
  "category": "tools",
  "desc": "Mengambil source code HTML dari sebuah website",
  "usage": ".gethtml <url>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/gethtml", __meta)
