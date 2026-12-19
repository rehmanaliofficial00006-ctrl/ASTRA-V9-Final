// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-guild.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "guild-utama",
  "command": [
    "guild-utama",
    "guildutama",
    "rpgguild"
  ],
  "category": "rpg",
  "desc": "Fitur RPG guild-utama",
  "usage": ".guild-utama",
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
module.exports = __hm.plugin("rpg/rpg-guild", __meta)
