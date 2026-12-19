// cr: Abdul MD — ported from Elysia Assistant V5 (tools/countemoji.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "countemoji",
  "command": [
    "countemoji",
    "emojicount"
  ],
  "category": "tools",
  "desc": "Hitung jumlah emoji di teks",
  "usage": ".countemoji <teks>",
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
module.exports = __hm.plugin("tools/countemoji", __meta)
