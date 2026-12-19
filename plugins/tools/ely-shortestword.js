// cr: Abdul MD — ported from Elysia Assistant V5 (tools/shortestword.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "shortestword",
  "command": [
    "shortestword",
    "pkkata"
  ],
  "category": "tools",
  "desc": "Cari kata terpendek",
  "usage": ".shortestword <teks>",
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
module.exports = __hm.plugin("tools/shortestword", __meta)
