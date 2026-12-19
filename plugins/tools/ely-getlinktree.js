// cr: Abdul MD — ported from Elysia Assistant V5 (tools/getlinktree.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "getlinktree",
  "command": [
    "getlinktree",
    "lt",
    "linktree"
  ],
  "category": "tools",
  "desc": "Mengambil semua link dari halaman Linktree",
  "usage": ".linktree <url_linktree>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/getlinktree", __meta)
