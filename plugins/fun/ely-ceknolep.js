// cr: Abdul MD — ported from Elysia Assistant V5 (fun/ceknolep.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceknolep",
  "command": [
    "ceknolep"
  ],
  "category": "fun",
  "desc": "Cek level nolep hari ini",
  "usage": ".ceknolep [nama]",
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
module.exports = __hm.plugin("fun/ceknolep", __meta)
