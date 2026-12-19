// cr: Abdul MD — ported from Elysia Assistant V5 (maker/matrixcard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "matrixcard",
  "command": [
    "matrixcard"
  ],
  "category": "maker",
  "desc": "Kartu teks gaya Hacker Matrix Hijau",
  "usage": ".matrixcard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/matrixcard", __meta)
