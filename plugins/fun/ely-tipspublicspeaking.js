// cr: Abdul MD — ported from Elysia Assistant V5 (quotes/tipspublicspeaking.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tipspublicspeaking",
  "command": [
    "tipspublicspeaking"
  ],
  "category": "fun",
  "desc": "Dapatkan Tips Public Speaking acak setiap hari",
  "usage": ".tipspublicspeaking",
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
module.exports = __hm.plugin("quotes/tipspublicspeaking", __meta)
