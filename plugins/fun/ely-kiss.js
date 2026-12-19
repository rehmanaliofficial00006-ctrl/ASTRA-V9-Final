// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/kiss.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kiss",
  "command": [
    "kiss",
    "cium"
  ],
  "category": "fun",
  "desc": "Aksi roleplay cium dengan animasi anime",
  "usage": ".kiss @user",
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
module.exports = __hm.plugin("roleplay/kiss", __meta)
