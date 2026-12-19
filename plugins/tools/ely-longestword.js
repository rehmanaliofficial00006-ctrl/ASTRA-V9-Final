// cr: Abdul MD — ported from Elysia Assistant V5 (tools/longestword.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "longestword",
  "command": [
    "longestword",
    "kukata"
  ],
  "category": "tools",
  "desc": "Cari kata terpanjang",
  "usage": ".longestword <teks>",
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
module.exports = __hm.plugin("tools/longestword", __meta)
