// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/jpmupdate.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jpmupdate",
  "command": [
    "jpmupdate",
    "updatejpm",
    "broadcastupdate",
    "shareupdate"
  ],
  "category": "owner",
  "desc": "Fitur jpm jpmupdate",
  "usage": ".jpmupdate",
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
module.exports = __hm.plugin("jpm/jpmupdate", __meta)
