// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/stopautojpmtag.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stopautojpmtag",
  "command": [
    "stopautojpmtag"
  ],
  "category": "owner",
  "desc": "Fitur jpm stopautojpmtag",
  "usage": ".stopautojpmtag",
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
module.exports = __hm.plugin("jpm/stopautojpmtag", __meta)
