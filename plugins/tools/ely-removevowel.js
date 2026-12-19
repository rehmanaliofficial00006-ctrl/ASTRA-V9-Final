// cr: Abdul MD — ported from Elysia Assistant V5 (tools/removevowel.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "removevowel",
  "command": [
    "removevowel",
    "hapusvokal"
  ],
  "category": "tools",
  "desc": "Hapus huruf vokal dari teks",
  "usage": ".removevowel <teks>",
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
module.exports = __hm.plugin("tools/removevowel", __meta)
