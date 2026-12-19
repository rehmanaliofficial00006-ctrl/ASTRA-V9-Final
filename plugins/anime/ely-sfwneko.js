// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwneko.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwneko",
  "command": [
    "sfwneko"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori neko",
  "usage": ".sfwneko",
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
module.exports = __hm.plugin("anime/sfwneko", __meta)
