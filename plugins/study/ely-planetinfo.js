// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/planetinfo.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "planetinfo",
  "command": [
    "planetinfo"
  ],
  "category": "study",
  "desc": "Fakta singkat planet terbesar & terkecil",
  "usage": ".planetinfo",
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
module.exports = __hm.plugin("edukasi/planetinfo", __meta)
