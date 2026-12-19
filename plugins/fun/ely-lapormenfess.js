// cr: Abdul MD — ported from Elysia Assistant V5 (menfess/lapormenfess.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "lapormenfess",
  "command": [
    "lapormenfess",
    "reportmenfess"
  ],
  "category": "fun",
  "desc": "Laporkan menfess yang melecehkan / spam ke owner",
  "usage": ".lapormenfess [ID] alasan",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("menfess/lapormenfess", __meta)
