// cr: Abdul MD — ported from Elysia Assistant V5 (canvas/fakebankjago.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fakebankjago",
  "command": [
    "fakebankjago"
  ],
  "category": "maker",
  "desc": "Membuat gambar chat iPhone style",
  "usage": ".fakebankjago <text>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("canvas/fakebankjago", __meta)
