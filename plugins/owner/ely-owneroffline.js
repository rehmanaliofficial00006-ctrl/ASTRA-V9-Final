// cr: Abdul MD — ported from Elysia Assistant V5 (owner/owneroffline.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "owneroffline",
  "command": [
    "owneroffline",
    "autoreplypc",
    "offlinemode",
    "pcautoreply"
  ],
  "category": "owner",
  "desc": "Auto-reply chat pribadi saat nomor bot (owner) dichat tanpa command",
  "usage": ".owneroffline <on|off|set teks>",
  "owner": true,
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
module.exports = __hm.plugin("owner/owneroffline", __meta)
