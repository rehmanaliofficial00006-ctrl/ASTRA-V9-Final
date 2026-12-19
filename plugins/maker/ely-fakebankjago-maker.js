// cr: Abdul MD — ported from Elysia Assistant V5 (maker/fakebankjago.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fakebankjago",
  "command": ["fakebankjago2"],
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
module.exports = __hm.plugin("maker/fakebankjago", __meta)
