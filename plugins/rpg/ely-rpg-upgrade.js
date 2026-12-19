// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-upgrade.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "upgrade-utama",
  "command": [
    "upgrade-utama",
    "upgradeutama",
    "rpgupgrade"
  ],
  "category": "rpg",
  "desc": "Fitur RPG upgrade-utama",
  "usage": ".upgrade-utama",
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
module.exports = __hm.plugin("rpg/rpg-upgrade", __meta)
