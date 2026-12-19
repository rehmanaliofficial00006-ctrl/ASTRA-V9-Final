// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/merchant.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "merchant",
  "command": [
    "merchant"
  ],
  "category": "rpg",
  "desc": "Jual beli item ke NPC merchant",
  "usage": ".merchant <buy/sell> <item> <qty>",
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
module.exports = __hm.plugin("rpg/merchant", __meta)
