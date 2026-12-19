// cr: Abdul MD — ported from Elysia Assistant V5 (audio/apulsator.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "apulsator",
  "command": [
    "apulsator"
  ],
  "category": "audio",
  "desc": "apulsator",
  "usage": ".apulsator",
  "owner": false,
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
module.exports = __hm.plugin("audio/apulsator", __meta)
