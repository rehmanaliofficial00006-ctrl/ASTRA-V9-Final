// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/hurufkorea.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hurufkorea",
  "command": [
    "hurufkorea"
  ],
  "category": "study",
  "desc": "Pengenalan vokal dasar Hangul Korea",
  "usage": ".hurufkorea",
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
module.exports = __hm.plugin("edukasi/hurufkorea", __meta)
