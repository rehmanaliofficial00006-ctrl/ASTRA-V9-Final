// cr: Abdul MD — ported from Elysia Assistant V5 (tools/masktext.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "masktext",
  "command": [
    "masktext"
  ],
  "category": "tools",
  "desc": "Sensor sebagian huruf di teks",
  "usage": ".masktext",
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
module.exports = __hm.plugin("tools/masktext", __meta)
