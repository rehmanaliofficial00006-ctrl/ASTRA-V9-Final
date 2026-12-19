// cr: Abdul MD — ported from Elysia Assistant V5 (pushkontak/setdelaypushkontak.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "setdelaypushkontak",
  "command": [
    "setdelaypushkontak"
  ],
  "category": "owner",
  "desc": "Fitur pushkontak setdelaypushkontak",
  "usage": ".setdelaypushkontak",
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
module.exports = __hm.plugin("pushkontak/setdelaypushkontak", __meta)
