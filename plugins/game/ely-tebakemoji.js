// cr: Abdul MD — ported from Elysia Assistant V5 (tebak/tebakemoji.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tebakemoji",
  "command": [
    "tebakemoji",
    "temoji"
  ],
  "category": "game",
  "desc": "Main kuis Tebak Emoji berhadiah Koin & EXP",
  "usage": ".tebakemoji",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tebak/tebakemoji", __meta)
