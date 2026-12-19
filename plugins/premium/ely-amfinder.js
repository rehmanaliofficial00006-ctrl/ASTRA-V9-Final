// cr: Abdul MD — ported from Elysia Assistant V5 (premium/amfinder.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "amfinder",
  "command": [
    "amfinder"
  ],
  "category": "premium",
  "desc": "amfinder <url tiktok>",
  "usage": ".amfinder <url tiktok>",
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
module.exports = __hm.plugin("premium/amfinder", __meta)
