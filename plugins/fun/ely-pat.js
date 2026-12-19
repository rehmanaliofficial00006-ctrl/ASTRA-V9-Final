// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/pat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pat",
  "command": [
    "pat",
    "elus"
  ],
  "category": "fun",
  "desc": "Aksi roleplay elus kepala dengan animasi anime",
  "usage": ".pat @user",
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
module.exports = __hm.plugin("roleplay/pat", __meta)
