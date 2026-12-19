// cr: Abdul MD — ported from Elysia Assistant V5 (tools/nikparser.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "nikparser",
  "command": [
    "nikparser",
    "nik",
    "ceknik"
  ],
  "category": "tools",
  "desc": "Parse dan validasi NIK KTP",
  "usage": ".nikparser <16 digit NIK>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/nikparser", __meta)
