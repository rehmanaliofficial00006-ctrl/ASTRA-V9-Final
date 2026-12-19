// cr: Abdul MD — ported from Elysia Assistant V5 (premium/amprem.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "amprem",
  "command": [
    "amprem",
    "batalkan"
  ],
  "category": "premium",
  "desc": "Aktivasi akun Alight Motion Premium via Magic Link",
  "usage": ".amprem <email>",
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
module.exports = __hm.plugin("premium/amprem", __meta)
