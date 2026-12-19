// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_telephone.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_telephone",
  "command": [
    "fx_telephone"
  ],
  "category": "audio",
  "desc": "Efek suara telepon klasik",
  "usage": ".fx_telephone (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_telephone", __meta)
