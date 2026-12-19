// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_radio.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_radio",
  "command": [
    "fx_radio"
  ],
  "category": "audio",
  "desc": "Efek suara radio jadul",
  "usage": ".fx_radio (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_radio", __meta)
