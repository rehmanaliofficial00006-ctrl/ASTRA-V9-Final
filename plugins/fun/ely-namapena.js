// cr: Abdul MD — ported from Elysia Assistant V5 (fun/namapena.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "namapena",
  "command": [
    "namapena"
  ],
  "category": "fun",
  "desc": "Generate ide nama pena keren",
  "usage": ".namapena [nama]",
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
module.exports = __hm.plugin("fun/namapena", __meta)
