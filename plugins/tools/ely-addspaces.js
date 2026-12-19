// cr: Abdul MD — ported from Elysia Assistant V5 (tools/addspaces.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "addspaces",
  "command": [
    "addspaces",
    "addspace"
  ],
  "category": "tools",
  "desc": "Tambah spasi antar huruf",
  "usage": ".addspaces <teks>",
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
module.exports = __hm.plugin("tools/addspaces", __meta)
