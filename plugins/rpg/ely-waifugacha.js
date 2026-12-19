// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/waifugacha.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "waifugacha",
  "command": [
    "waifugacha"
  ],
  "category": "rpg",
  "desc": "Gacha waifu anime lengkap: pity, rate-up banner, kizuna, foto karakter",
  "usage": ".waifugacha",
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
module.exports = __hm.plugin("rpg/waifugacha", __meta)
