// cr: Abdul MD — ported from Elysia Assistant V5 (tools/richaudio.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "richaudio",
  "command": [
    "richaudio",
    "audiorich",
    "podcastmsg"
  ],
  "category": "tools",
  "desc": "Mengirimkan audio dalam kartu pemutar podcast interaktif (Rich Audio Player)",
  "usage": ".audiorich <judul> | [artis] (reply audio atau sertakan URL MP3)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 8,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/richaudio", __meta)
