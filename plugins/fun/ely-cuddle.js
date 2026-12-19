// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/cuddle.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cuddle",
  "command": [
    "cuddle",
    "manja"
  ],
  "category": "fun",
  "desc": "Aksi roleplay cuddle dengan animasi anime",
  "usage": ".cuddle @user",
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
module.exports = __hm.plugin("roleplay/cuddle", __meta)
