// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/autoswgc.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "autoswgc",
  "command": [
    "autoswgc"
  ],
  "category": "owner",
  "desc": "Fitur jpm autoswgc",
  "usage": ".autoswgc",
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
module.exports = __hm.plugin("jpm/autoswgc", __meta)
