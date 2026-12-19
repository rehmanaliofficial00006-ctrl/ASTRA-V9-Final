// cr: Abdul MD — ported from Elysia Assistant V5 (owner/swgcv2all.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "swgcv2all",
  "command": ["swgcally2"],
  "category": "owner",
  "desc": "Post Group Status V2 ke SEMUA grup",
  "usage": ".swgcally2 <teks> atau reply media",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("owner/swgcv2all", __meta)
