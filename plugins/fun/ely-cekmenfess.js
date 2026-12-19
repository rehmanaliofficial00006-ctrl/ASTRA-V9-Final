// cr: Abdul MD — ported from Elysia Assistant V5 (menfess/cekmenfess.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekmenfess",
  "command": [
    "cekmenfess"
  ],
  "category": "fun",
  "desc": "(Owner) lihat pengirim & isi percakapan menfess",
  "usage": ".cekmenfess ID",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 0,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("menfess/cekmenfess", __meta)
