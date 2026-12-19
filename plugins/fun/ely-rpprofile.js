// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/rpprofile.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rpprofile",
  "command": [
    "rpprofile",
    "rpcard",
    "rpstatus"
  ],
  "category": "fun",
  "desc": "Lihat kartu profil Roleplay, mood, dan poin affection kamu",
  "usage": ".rpprofile [@user]",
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
module.exports = __hm.plugin("roleplay/rpprofile", __meta)
