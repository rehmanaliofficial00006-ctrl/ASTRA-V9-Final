// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_alien.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_alien",
  "command": [
    "fx_alien"
  ],
  "category": "audio",
  "desc": "Efek suara Alien luar angkasa",
  "usage": ".fx_alien (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_alien", __meta)
