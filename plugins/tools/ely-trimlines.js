// cr: Abdul MD — ported from Elysia Assistant V5 (tools/trimlines.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "trimlines",
  "command": [
    "trimlines",
    "trimbaris"
  ],
  "category": "tools",
  "desc": "Hapus baris kosong",
  "usage": ".trimlines <teks>",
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
module.exports = __hm.plugin("tools/trimlines", __meta)
