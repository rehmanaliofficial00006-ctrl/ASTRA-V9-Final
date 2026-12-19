// cr: Abdul MD — ported from Elysia Assistant V5 (user/boostexp.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "boostexp",
  "command": [
    "boostexp",
    "meditasiexp",
    "latihanlevel",
    "trainexp"
  ],
  "category": "profil",
  "desc": "Latihan fokus Astral setiap 30 menit untuk memperoleh bonus EXP instan",
  "usage": ".boostexp",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("user/boostexp", __meta)
