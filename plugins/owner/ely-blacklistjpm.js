// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/blacklistjpm.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "blacklistjpm",
  "command": [
    "blacklistjpm",
    "bljpm",
    "jpmbl",
    "jpmblacklist",
    "listblacklistjpm"
  ],
  "category": "owner",
  "desc": "Fitur jpm blacklistjpm",
  "usage": ".blacklistjpm",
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
module.exports = __hm.plugin("jpm/blacklistjpm", __meta)
