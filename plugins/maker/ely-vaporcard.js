// cr: Abdul MD — ported from Elysia Assistant V5 (maker/vaporcard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vaporcard",
  "command": [
    "vaporcard"
  ],
  "category": "maker",
  "desc": "Kartu teks gaya Vaporwave",
  "usage": ".vaporcard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/vaporcard", __meta)
