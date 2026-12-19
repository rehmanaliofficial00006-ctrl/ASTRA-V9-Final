// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_phaser.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_phaser",
  "command": [
    "fx_phaser"
  ],
  "category": "audio",
  "desc": "Efek gitar/vokal Phaser",
  "usage": ".fx_phaser (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_phaser", __meta)
