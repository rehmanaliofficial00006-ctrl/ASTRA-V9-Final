// cr: Abdul MD — ported from Elysia Assistant V5 (menfess/tarikmenfess.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tarikmenfess",
  "command": [
    "tarikmenfess",
    "hapusmenfess"
  ],
  "category": "fun",
  "desc": "Tarik (hapus) menfess yang sudah terkirim",
  "usage": ".tarikmenfess ID",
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
module.exports = __hm.plugin("menfess/tarikmenfess", __meta)
