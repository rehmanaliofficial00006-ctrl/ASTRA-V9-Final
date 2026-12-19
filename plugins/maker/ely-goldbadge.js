// cr: Abdul MD — ported from Elysia Assistant V5 (maker/goldbadge.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "goldbadge",
  "command": [
    "goldbadge"
  ],
  "category": "maker",
  "desc": "Lencana teks gaya Emas Mewah",
  "usage": ".goldbadge <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/goldbadge", __meta)
