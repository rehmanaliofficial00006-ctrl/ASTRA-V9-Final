// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-claim.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "claim",
  "command": ["rpgclaim","claim2"],
  "category": "rpg",
  "desc": "claim",
  "usage": ".claim",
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
module.exports = __hm.plugin("rpg/rpg-claim", __meta)
