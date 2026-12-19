// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/sawer.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sawer",
  "command": [
    "sawer"
  ],
  "category": "rpg",
  "desc": "sawer",
  "usage": ".sawer",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/sawer", __meta)
