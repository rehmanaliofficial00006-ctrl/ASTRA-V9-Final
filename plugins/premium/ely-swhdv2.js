// cr: Abdul MD — ported from Elysia Assistant V5 (premium/swhdv2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "swhdv2",
  "command": [
    "swhdv2",
    "swhd2"
  ],
  "category": "premium",
  "desc": "Convert document atau URL tourl menjadi image/video HD (Anti-Buffering & Heavy File)",
  "usage": ".swhdv2 [caption] atau .swhdv2 <link_tourl>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": true,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("premium/swhdv2", __meta)
