// cr: Abdul MD — ported from Elysia Assistant V5 (tools/capitalizewords.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "capitalizewords",
  "command": ["capitalizewords"],
  "category": "tools",
  "desc": "Kapital huruf pertama seluruh teks",
  "usage": ".capitalizewords <teks>",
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
module.exports = __hm.plugin("tools/capitalizewords", __meta)
