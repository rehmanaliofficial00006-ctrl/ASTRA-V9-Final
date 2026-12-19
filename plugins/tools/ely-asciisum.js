// cr: Abdul MD — ported from Elysia Assistant V5 (tools/asciisum.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "asciisum",
  "command": [
    "asciisum",
    "sumascii"
  ],
  "category": "tools",
  "desc": "Jumlahkan nilai ASCII tiap karakter",
  "usage": ".asciisum <teks>",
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
module.exports = __hm.plugin("tools/asciisum", __meta)
