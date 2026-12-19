// cr: Abdul MD — ported from Elysia Assistant V5 (fun/jodoh.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jodoh",
  "command": ["jodoh2","match2","shipcouple"],
  "category": "fun",
  "desc": "Jodohkan 2 member random dengan kecocokan",
  "usage": ".jodoh",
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
module.exports = __hm.plugin("fun/jodoh", __meta)
