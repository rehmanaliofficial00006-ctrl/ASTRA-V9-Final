// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/dance.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "dance",
  "command": [
    "dance",
    "joget"
  ],
  "category": "fun",
  "desc": "Aksi roleplay dance dengan animasi anime",
  "usage": ".dance [@user]",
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
module.exports = __hm.plugin("roleplay/dance", __meta)
