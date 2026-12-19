// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/npc.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "npc",
  "command": [
    "npc"
  ],
  "category": "rpg",
  "desc": "Bicara dengan NPC",
  "usage": ".npc",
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
module.exports = __hm.plugin("rpg/npc", __meta)
