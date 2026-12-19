// cr: Abdul MD — ported from Elysia Assistant V5 (maker/crimsoncard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "crimsoncard",
  "command": [
    "crimsoncard"
  ],
  "category": "maker",
  "desc": "Kartu teks gaya Merah Crimson",
  "usage": ".crimsoncard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/crimsoncard", __meta)
