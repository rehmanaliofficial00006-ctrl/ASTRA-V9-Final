// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_underwater.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_underwater",
  "command": [
    "fx_underwater"
  ],
  "category": "audio",
  "desc": "Efek suara di bawah air",
  "usage": ".fx_underwater (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_underwater", __meta)
