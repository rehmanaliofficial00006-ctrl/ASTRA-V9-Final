// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/setdelayjpm.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "setdelayjpm",
  "command": [
    "setdelayjpm"
  ],
  "category": "owner",
  "desc": "Fitur jpm setdelayjpm",
  "usage": ".setdelayjpm",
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
module.exports = __hm.plugin("jpm/setdelayjpm", __meta)
