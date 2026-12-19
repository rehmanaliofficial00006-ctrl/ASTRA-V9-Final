// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-hunt.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hunt-utama",
  "command": [
    "hunt-utama",
    "huntutama",
    "rpghunt"
  ],
  "category": "rpg",
  "desc": "Fitur RPG hunt-utama",
  "usage": ".hunt-utama",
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
module.exports = __hm.plugin("rpg/rpg-hunt", __meta)
