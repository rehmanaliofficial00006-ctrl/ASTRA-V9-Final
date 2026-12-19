// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-shop.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "shop-utama",
  "command": [
    "shop-utama",
    "rpgshop",
    "tokorpg"
  ],
  "category": "rpg",
  "desc": "Fitur RPG shop-utama",
  "usage": ".shop-utama",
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
module.exports = __hm.plugin("rpg/rpg-shop", __meta)
