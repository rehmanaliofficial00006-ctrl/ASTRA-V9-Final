// cr: Abdul MD — ported from Elysia Assistant V5 (pushkontak/pushkontak.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pushkontak",
  "command": [
    "pushkontak",
    "puskontak"
  ],
  "category": "owner",
  "desc": "Fitur pushkontak pushkontak",
  "usage": ".pushkontak",
  "owner": true,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("pushkontak/pushkontak", __meta)
