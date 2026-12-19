// cr: Abdul MD — ported from Elysia Assistant V5 (menfess/samaranmenfess.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "samaranmenfess",
  "command": [
    "samaranmenfess",
    "setsamaran"
  ],
  "category": "fun",
  "desc": "Atur nama samaran yang tampil di menfess-mu",
  "usage": ".samaranmenfess nama",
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
module.exports = __hm.plugin("menfess/samaranmenfess", __meta)
