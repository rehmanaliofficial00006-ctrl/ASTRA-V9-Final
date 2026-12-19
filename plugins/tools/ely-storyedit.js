// cr: Abdul MD — ported from Elysia Assistant V5 (tools/storyedit.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "storyedit",
  "command": [
    "storyedit",
    "storyedit2",
    "stedit"
  ],
  "category": "tools",
  "desc": "Bikin story edit Endless Green - Gunung Kembang",
  "usage": ".storyedit <text>",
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
module.exports = __hm.plugin("tools/storyedit", __meta)
