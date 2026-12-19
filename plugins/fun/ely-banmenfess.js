// cr: Abdul MD — ported from Elysia Assistant V5 (menfess/banmenfess.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "banmenfess",
  "command": [
    "banmenfess",
    "unbanmenfess",
    "listbanmenfess",
    "statmenfess"
  ],
  "category": "fun",
  "desc": "(Owner) ban / unban user dari menfess, daftar ban, statistik",
  "usage": ".banmenfess nomor alasan",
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
module.exports = __hm.plugin("menfess/banmenfess", __meta)
