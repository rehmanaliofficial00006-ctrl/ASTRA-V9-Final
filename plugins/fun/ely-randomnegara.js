// cr: Abdul MD — ported from Elysia Assistant V5 (fun/randomnegara.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "randomnegara",
  "command": [
    "randomnegara"
  ],
  "category": "fun",
  "desc": "Pilih destinasi negara acak",
  "usage": ".randomnegara [nama]",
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
module.exports = __hm.plugin("fun/randomnegara", __meta)
