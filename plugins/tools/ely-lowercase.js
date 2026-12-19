// cr: Abdul MD — ported from Elysia Assistant V5 (tools/lowercase.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "lowercase",
  "command": [
    "lowercase"
  ],
  "category": "tools",
  "desc": "Ubah seluruh teks jadi huruf kecil",
  "usage": ".lowercase",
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
module.exports = __hm.plugin("tools/lowercase", __meta)
