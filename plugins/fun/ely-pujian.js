// cr: Abdul MD — ported from Elysia Assistant V5 (fun/pujian.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pujian",
  "command": [
    "pujian"
  ],
  "category": "fun",
  "desc": "Berikan pujian tulus & penyemangat",
  "usage": ".pujian [nama]",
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
module.exports = __hm.plugin("fun/pujian", __meta)
