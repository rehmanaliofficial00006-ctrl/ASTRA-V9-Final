// cr: Abdul MD — ported from Elysia Assistant V5 (maker/royalcard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "royalcard",
  "command": [
    "royalcard"
  ],
  "category": "maker",
  "desc": "Kartu teks gaya Royal Indigo Emas",
  "usage": ".royalcard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/royalcard", __meta)
