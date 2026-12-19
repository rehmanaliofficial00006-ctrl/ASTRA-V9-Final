// cr: Abdul MD — ported from Elysia Assistant V5 (tools/shufflelines.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "shufflelines",
  "command": [
    "shufflelines"
  ],
  "category": "tools",
  "desc": "Acak urutan baris teks",
  "usage": ".shufflelines",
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
module.exports = __hm.plugin("tools/shufflelines", __meta)
