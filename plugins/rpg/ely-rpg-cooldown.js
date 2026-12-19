// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-cooldown.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rpgcooldown",
  "command": [
    "rpgcooldown",
    "cd",
    "cekcd",
    "rpgcd"
  ],
  "category": "rpg",
  "desc": "Fitur RPG cooldown",
  "usage": ".cooldown",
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
module.exports = __hm.plugin("rpg/rpg-cooldown", __meta)
