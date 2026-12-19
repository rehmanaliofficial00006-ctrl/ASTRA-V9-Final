// cr: Abdul MD — ported from Elysia Assistant V5 (tools/wordfreq.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "wordfreq",
  "command": [
    "wordfreq",
    "frekuensi"
  ],
  "category": "tools",
  "desc": "Frekuensi kemunculan tiap kata",
  "usage": ".wordfreq <teks>",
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
module.exports = __hm.plugin("tools/wordfreq", __meta)
