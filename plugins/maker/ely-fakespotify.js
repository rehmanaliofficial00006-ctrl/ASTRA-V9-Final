// cr: Abdul MD — ported from Elysia Assistant V5 (maker/fakespotify.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fakespotify",
  "command": [
    "fakespotify",
    "fspotify"
  ],
  "category": "maker",
  "desc": "fakespotify judul|artis|...",
  "usage": ".fakespotify judul|artis|...",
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
module.exports = __hm.plugin("maker/fakespotify", __meta)
