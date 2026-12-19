// cr: Abdul MD — ported from Elysia Assistant V5 (fun/top.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "top5",
  "command": [
    "top5",
    "toplist"
  ],
  "category": "fun",
  "desc": "Random top 5 member untuk kategori tertentu",
  "usage": ".top5 <kategori>",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("fun/top", __meta)
