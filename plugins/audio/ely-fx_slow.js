// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_slow.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_slow",
  "command": [
    "fx_slow"
  ],
  "category": "audio",
  "desc": "Perlambat tempo audio 0.75x",
  "usage": ".fx_slow (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_slow", __meta)
