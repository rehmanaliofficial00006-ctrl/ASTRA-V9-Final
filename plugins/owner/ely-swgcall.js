// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/swgcall.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "swgcall",
  "command": ["swgcall2","jpmswgc"],
  "category": "owner",
  "desc": "Fitur jpm swgcall",
  "usage": ".swgcall",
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
module.exports = __hm.plugin("jpm/swgcall", __meta)
