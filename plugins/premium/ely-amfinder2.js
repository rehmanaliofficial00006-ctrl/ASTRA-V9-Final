// cr: Abdul MD — ported from Elysia Assistant V5 (premium/amfinder2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "amfind2",
  "command": [
    "amfind2",
    "caripreset"
  ],
  "category": "premium",
  "desc": "amfind2 <url tiktok>",
  "usage": ".amfind2 <url tiktok>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": true,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("premium/amfinder2", __meta)
