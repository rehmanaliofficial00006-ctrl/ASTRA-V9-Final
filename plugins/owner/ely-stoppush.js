// cr: Abdul MD — ported from Elysia Assistant V5 (pushkontak/stoppush.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stoppush",
  "command": [
    "stoppush",
    "stoppushkontak",
    "stoppus"
  ],
  "category": "owner",
  "desc": "Fitur pushkontak stoppush",
  "usage": ".stoppush",
  "owner": true,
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
module.exports = __hm.plugin("pushkontak/stoppush", __meta)
