// cr: Abdul MD — ported from Elysia Assistant V5 (owner/baca.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "baca",
  "command": [
    "baca",
    "read",
    "markread"
  ],
  "category": "owner",
  "desc": "Tandai pesan sebagai sudah dibaca",
  "usage": ".baca",
  "owner": true,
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
module.exports = __hm.plugin("owner/baca", __meta)
