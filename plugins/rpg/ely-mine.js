// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/mine.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mine",
  "command": [
    "mine"
  ],
  "category": "rpg",
  "desc": "mine",
  "usage": ".mine",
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
module.exports = __hm.plugin("rpg/mine", __meta)
