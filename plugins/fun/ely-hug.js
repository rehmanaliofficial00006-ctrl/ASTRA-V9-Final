// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/hug.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hug",
  "command": [
    "hug",
    "peluk"
  ],
  "category": "fun",
  "desc": "Aksi roleplay peluk dengan animasi anime",
  "usage": ".hug @user",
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
module.exports = __hm.plugin("roleplay/hug", __meta)
