// cr: Abdul MD — ported from Elysia Assistant V5 (user/claimlevel.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "claimlevel",
  "command": [
    "claimlevel",
    "rewardlevel",
    "hadiahlevel",
    "petilevel"
  ],
  "category": "profil",
  "desc": "Klaim peti hadiah milestone setiap kenaikan 5 level",
  "usage": ".claimlevel",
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
module.exports = __hm.plugin("user/claimlevel", __meta)
