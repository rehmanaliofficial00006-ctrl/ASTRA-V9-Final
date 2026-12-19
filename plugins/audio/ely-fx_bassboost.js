// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_bassboost.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_bassboost",
  "command": [
    "fx_bassboost"
  ],
  "category": "audio",
  "desc": "Efek audio Bass Boost mantap",
  "usage": ".fx_bassboost (reply audio)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("audiofx/fx_bassboost", __meta)
