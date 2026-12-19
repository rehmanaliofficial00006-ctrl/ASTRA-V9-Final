// cr: Abdul MD — ported from Elysia Assistant V5 (maker/statuscard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "statuscard",
  "command": [
    "statuscard"
  ],
  "category": "maker",
  "desc": "Kartu status bio estetik",
  "usage": ".statuscard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/statuscard", __meta)
