// cr: Abdul MD — ported from Elysia Assistant V5 (tools/charfreq.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "charfreq",
  "command": [
    "charfreq",
    "frekchar"
  ],
  "category": "tools",
  "desc": "Frekuensi tiap karakter",
  "usage": ".charfreq <teks>",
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
module.exports = __hm.plugin("tools/charfreq", __meta)
