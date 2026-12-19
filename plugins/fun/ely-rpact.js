// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/rpact.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rpact",
  "command": [
    "rpact",
    "rplist"
  ],
  "category": "fun",
  "desc": "Daftar lengkap aksi interaksi Roleplay Abdul MD",
  "usage": ".rpact",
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
module.exports = __hm.plugin("roleplay/rpact", __meta)
