// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/hero.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hero",
  "command": [
    "hero"
  ],
  "category": "rpg",
  "desc": "hero",
  "usage": ".hero",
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
module.exports = __hm.plugin("rpg/hero", __meta)
