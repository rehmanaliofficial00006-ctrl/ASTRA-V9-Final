// cr: Abdul MD — ported from Elysia Assistant V5 (owner/swgcall.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "swgcall",
  "command": ["swgcsemua", "swgcbroadcast"],
  "category": "owner",
  "desc": "Post Group Status/Story ke SEMUA grup sekaligus (border hijau)",
  "usage": ".swgcsemua <teks> atau reply media",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 30,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("owner/swgcall", __meta)
