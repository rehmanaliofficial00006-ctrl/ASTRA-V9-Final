// cr: Abdul MD — ported from Elysia Assistant V5 (tools/asciiart.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "asciiart",
  "command": [
    "asciiart",
    "asciiname"
  ],
  "category": "tools",
  "desc": "Buat ASCII art nama sederhana",
  "usage": ".asciiart <teks>",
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
module.exports = __hm.plugin("tools/asciiart", __meta)
