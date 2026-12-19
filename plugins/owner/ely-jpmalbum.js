// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/jpmalbum.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jpmalbum",
  "command": [
    "jpmalbum",
    "jpmab",
    "jaseralbum"
  ],
  "category": "owner",
  "desc": "Fitur jpm jpmalbum",
  "usage": ".jpmalbum",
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
module.exports = __hm.plugin("jpm/jpmalbum", __meta)
