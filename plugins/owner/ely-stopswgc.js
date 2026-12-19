// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/stopswgc.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stopswgc",
  "command": [
    "stopswgc"
  ],
  "category": "owner",
  "desc": "Fitur jpm stopswgc",
  "usage": ".stopswgc",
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
module.exports = __hm.plugin("jpm/stopswgc", __meta)
