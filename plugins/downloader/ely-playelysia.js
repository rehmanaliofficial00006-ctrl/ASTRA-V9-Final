// cr: Abdul MD — ported from Elysia Assistant V5 (download/playelysia.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "playstream",
  "command": ["playstream","yp2"],
  "category": "downloader",
  "desc": "Play audio stream (Abdul MD)",
  "usage": ".playstream",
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
module.exports = __hm.plugin("download/playelysia", __meta)
