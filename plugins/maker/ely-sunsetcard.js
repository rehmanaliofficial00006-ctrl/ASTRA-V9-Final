// cr: Abdul MD — ported from Elysia Assistant V5 (maker/sunsetcard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sunsetcard",
  "command": [
    "sunsetcard"
  ],
  "category": "maker",
  "desc": "Kartu teks gaya Senja Oranye",
  "usage": ".sunsetcard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/sunsetcard", __meta)
