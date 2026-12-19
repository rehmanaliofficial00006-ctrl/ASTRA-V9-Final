// cr: Abdul MD — ported from Elysia Assistant V5 (tools/mirrorword.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mirrorword",
  "command": [
    "mirrorword"
  ],
  "category": "tools",
  "desc": "Gabungkan teks asli dengan cerminannya",
  "usage": ".mirrorword",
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
module.exports = __hm.plugin("tools/mirrorword", __meta)
