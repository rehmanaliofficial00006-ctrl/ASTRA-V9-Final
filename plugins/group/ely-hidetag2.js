// cr: Abdul MD — ported from Elysia Assistant V5 (group/hidetag2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hidetag2",
  "command": [
    "hidetag2",
    "h2",
    "ht2"
  ],
  "category": "group",
  "desc": "Hidetag dengan fakeQuoted styling",
  "usage": ".h2 <text> atau reply pesan",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": true,
  "cooldown": 30,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("group/hidetag2", __meta)
