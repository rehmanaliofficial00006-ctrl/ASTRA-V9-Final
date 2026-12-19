// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hashmd5.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hashmd5",
  "command": [
    "hashmd5",
    "md5"
  ],
  "category": "tools",
  "desc": "Hash teks (MD5-like, simple)",
  "usage": ".hashmd5 <teks>",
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
module.exports = __hm.plugin("tools/hashmd5", __meta)
