// cr: Abdul MD — ported from Elysia Assistant V5 (maker/rankbadge.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rankbadge",
  "command": [
    "rankbadge"
  ],
  "category": "maker",
  "desc": "Buat lencana peringkat Pro",
  "usage": ".rankbadge <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/rankbadge", __meta)
