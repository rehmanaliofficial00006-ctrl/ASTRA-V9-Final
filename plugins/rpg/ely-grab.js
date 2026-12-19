// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/grab.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "grab",
  "command": [
    "grab"
  ],
  "category": "rpg",
  "desc": "grab",
  "usage": ".grab",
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
module.exports = __hm.plugin("rpg/grab", __meta)
