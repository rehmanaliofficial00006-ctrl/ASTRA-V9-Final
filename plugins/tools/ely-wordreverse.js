// cr: Abdul MD — ported from Elysia Assistant V5 (tools/wordreverse.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "wordreverse",
  "command": ["wordreverse"],
  "category": "tools",
  "desc": "Balik tiap kata (bukan seluruh teks)",
  "usage": ".wordreverse <teks>",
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
module.exports = __hm.plugin("tools/wordreverse", __meta)
