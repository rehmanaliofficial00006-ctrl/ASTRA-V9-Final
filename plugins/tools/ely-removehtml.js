// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removehtml.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removehtml",
  "command": [
    "removehtml",
    "striphtml"
  ],
  "category": "tools",
  "desc": "Hapus tag HTML dari teks",
  "usage": ".removehtml <teks>",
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
module.exports = __hm.plugin("tools/removehtml", __meta)
