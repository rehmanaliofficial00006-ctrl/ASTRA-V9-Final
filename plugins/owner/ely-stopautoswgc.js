// cr: Abdul MD — ported from Elysia Assistant V5 (jpm/stopautoswgc.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stopautoswgc",
  "command": [
    "stopautoswgc"
  ],
  "category": "owner",
  "desc": "Fitur jpm stopautoswgc",
  "usage": ".stopautoswgc",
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
module.exports = __hm.plugin("jpm/stopautoswgc", __meta)
