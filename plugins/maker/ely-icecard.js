// cr: Abdul MD — ported from Elysia Assistant V5 (maker/icecard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "icecard",
  "command": [
    "icecard"
  ],
  "category": "maker",
  "desc": "Kartu teks gaya Es Kristal Biru",
  "usage": ".icecard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/icecard", __meta)
