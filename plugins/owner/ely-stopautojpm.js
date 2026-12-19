// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/stopautojpm.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stopautojpm",
  "command": [
    "stopautojpm"
  ],
  "category": "owner",
  "desc": "Fitur jpm stopautojpm",
  "usage": ".stopautojpm",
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
module.exports = __hm.plugin("jpm/stopautojpm", __meta)
