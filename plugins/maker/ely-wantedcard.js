// cr: Abdul MD — ported from Elysia Assistant V5 (maker/wantedcard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "wantedcard",
  "command": [
    "wantedcard"
  ],
  "category": "maker",
  "desc": "Poster buronan Wanted teks",
  "usage": ".wantedcard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/wantedcard", __meta)
