// cr: Abdul MD — ported from Elysia Assistant V5 (tools/presetam.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "presetam",
  "command": ["presetam","findpreset","presettiktok","cariam"],
  "category": "tools",
  "desc": "Cari link preset Alight Motion dari caption & komentar video TikTok",
  "usage": ".presetam <url_tiktok>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/presetam", __meta)
