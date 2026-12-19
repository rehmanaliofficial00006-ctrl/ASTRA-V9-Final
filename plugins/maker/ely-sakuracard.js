// cr: Abdul MD — ported from Elysia Assistant V5 (maker/sakuracard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sakuracard",
  "command": [
    "sakuracard"
  ],
  "category": "maker",
  "desc": "Kartu teks tema Sakura Abdul MD",
  "usage": ".sakuracard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/sakuracard", __meta)
