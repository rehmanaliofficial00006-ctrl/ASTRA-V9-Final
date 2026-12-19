// cr: Abdul MD — ported from Elysia Assistant V5 (tools/spacetodash.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "spacetodash",
  "command": [
    "spacetodash",
    "s2d"
  ],
  "category": "tools",
  "desc": "Ganti spasi jadi tanda hubung",
  "usage": ".spacetodash <teks>",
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
module.exports = __hm.plugin("tools/spacetodash", __meta)
