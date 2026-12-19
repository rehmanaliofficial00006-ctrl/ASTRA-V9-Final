// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/byteconv.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "byteconv",
  "command": [
    "byteconv"
  ],
  "category": "tools",
  "desc": "Konversi ukuran file MB ke KB/GB",
  "usage": ".byteconv",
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
module.exports = __hm.plugin("kalkulator/byteconv", __meta)
