// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/blush.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "blush",
  "command": [
    "blush",
    "malu"
  ],
  "category": "fun",
  "desc": "Aksi roleplay blush dengan animasi anime",
  "usage": ".blush [@user]",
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
module.exports = __hm.plugin("roleplay/blush", __meta)
