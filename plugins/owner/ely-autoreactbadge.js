// cr: Abdul MD — ported from Elysia Assistant V5 (owner/autoreactbadge.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "autoreactbadge",
  "command": [
    "autoreactbadge",
    "autoreactstiker",
    "arbadge"
  ],
  "category": "owner",
  "desc": "Status & statistik auto react stiker badge",
  "usage": ".autoreactbadge",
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
module.exports = __hm.plugin("owner/autoreactbadge", __meta)
