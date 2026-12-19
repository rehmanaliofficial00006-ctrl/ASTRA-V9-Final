// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/bonk.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bonk",
  "command": [
    "bonk",
    "getok"
  ],
  "category": "fun",
  "desc": "Aksi roleplay bonk dengan animasi anime",
  "usage": ".bonk @user",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 4,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("roleplay/bonk", __meta)
