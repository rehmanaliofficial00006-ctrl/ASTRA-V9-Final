// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/autojpm.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "autojpm",
  "command": [
    "autojpm",
    "ajpm"
  ],
  "category": "owner",
  "desc": "Fitur jpm autojpm",
  "usage": ".autojpm",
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
module.exports = __hm.plugin("jpm/autojpm", __meta)
