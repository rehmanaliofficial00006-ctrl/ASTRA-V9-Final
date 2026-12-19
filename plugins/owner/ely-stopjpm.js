// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/stopjpm.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stopjpm",
  "command": [
    "stopjpm",
    "stopjasher",
    "stopjaser"
  ],
  "category": "owner",
  "desc": "Fitur jpm stopjpm",
  "usage": ".stopjpm",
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
module.exports = __hm.plugin("jpm/stopjpm", __meta)
