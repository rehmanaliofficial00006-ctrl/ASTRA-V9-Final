// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_helium.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_helium",
  "command": [
    "fx_helium"
  ],
  "category": "audio",
  "desc": "Efek suara gas Helium",
  "usage": ".fx_helium (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_helium", __meta)
