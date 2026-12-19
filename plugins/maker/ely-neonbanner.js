// cr: Abdul MD — ported from Elysia Assistant V5 (maker/neonbanner.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "neonbanner",
  "command": [
    "neonbanner"
  ],
  "category": "maker",
  "desc": "Banner teks gaya Neon Pink-Ungu",
  "usage": ".neonbanner <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/neonbanner", __meta)
