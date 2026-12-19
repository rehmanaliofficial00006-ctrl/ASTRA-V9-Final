// cr: Abdul MD — ported from Elysia Assistant V5 (maker/idcardmaker.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "idcardmaker",
  "command": [
    "idcardmaker"
  ],
  "category": "maker",
  "desc": "Kartu identitas gaya modern",
  "usage": ".idcardmaker <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/idcardmaker", __meta)
