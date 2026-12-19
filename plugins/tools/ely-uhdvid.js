// cr: Abdul MD — ported from Elysia Assistant V5 (tools/uhdvid.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "uhdvid",
  "command": [
    "uhdvid",
    "uhdvideo",
    "reminiv2",
    "v2hd"
  ],
  "category": "tools",
  "desc": "Meningkatkan dan memperbaiki kualitas/resolusi video (2x upscale)",
  "usage": ".uhdvid (reply/kirim video atau sertakan URL video)",
  "owner": false,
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
module.exports = __hm.plugin("tools/uhdvid", __meta)
