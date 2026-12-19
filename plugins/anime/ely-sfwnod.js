// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwnod.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwnod",
  "command": [
    "sfwnod"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori nod",
  "usage": ".sfwnod",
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
module.exports = __hm.plugin("anime/sfwnod", __meta)
