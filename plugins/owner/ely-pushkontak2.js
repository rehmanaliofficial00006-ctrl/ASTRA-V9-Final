// cr: Abdul MD — ported from Elysia Assistant V5 (pushkontak/pushkontak2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pushkontak2",
  "command": [
    "pushkontak2",
    "puskontak2",
    "push2"
  ],
  "category": "owner",
  "desc": "Fitur pushkontak pushkontak2",
  "usage": ".pushkontak2",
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
module.exports = __hm.plugin("pushkontak/pushkontak2", __meta)
