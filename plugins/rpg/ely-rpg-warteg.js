// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-warteg.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "warteg",
  "command": ["makanwarteg"],
  "category": "rpg",
  "desc": "Fitur RPG warteg",
  "usage": ".makanwarteg",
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
module.exports = __hm.plugin("rpg/rpg-warteg", __meta)
