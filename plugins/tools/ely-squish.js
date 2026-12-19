// cr: Abdul MD — ported from Elysia Assistant V5 (tools/squish.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "squish",
  "command": ["squish"],
  "category": "tools",
  "desc": "Rapikan spasi ganda jadi tunggal",
  "usage": ".squish <teks>",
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
module.exports = __hm.plugin("tools/squish", __meta)
