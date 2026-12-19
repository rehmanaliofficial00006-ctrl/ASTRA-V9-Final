// cr: Abdul MD — ported from Elysia Assistant V5 (channel/chptv.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "chptv",
  "command": [
    "chptv"
  ],
  "category": "channel",
  "desc": "chptv <id/link saluran> (reply media)",
  "usage": ".chptv <id/link saluran> (reply media)",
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
module.exports = __hm.plugin("channel/chptv", __meta)
