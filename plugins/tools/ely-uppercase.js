// cr: Abdul MD — ported from Elysia Assistant V5 (tools/uppercase.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "uppercase",
  "command": [
    "uppercase"
  ],
  "category": "tools",
  "desc": "Ubah seluruh teks jadi HURUF BESAR",
  "usage": ".uppercase",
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
module.exports = __hm.plugin("tools/uppercase", __meta)
