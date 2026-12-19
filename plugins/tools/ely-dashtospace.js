// cr: Abdul MD — ported from Elysia Assistant V5 (tools/dashtospace.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "dashtospace",
  "command": [
    "dashtospace",
    "d2s"
  ],
  "category": "tools",
  "desc": "Ganti tanda hubung jadi spasi",
  "usage": ".dashtospace <teks>",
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
module.exports = __hm.plugin("tools/dashtospace", __meta)
