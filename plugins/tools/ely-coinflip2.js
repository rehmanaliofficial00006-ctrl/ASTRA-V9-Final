// cr: Abdul MD — ported from Elysia Assistant V5 (tools/coinflip2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "coinflip2",
  "command": [
    "coinflip2"
  ],
  "category": "tools",
  "desc": "Lempar koin Kepala / Ekor",
  "usage": ".coinflip2",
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
module.exports = __hm.plugin("tools/coinflip2", __meta)
