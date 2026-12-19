// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwyawn.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwyawn",
  "command": [
    "sfwyawn"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori yawn",
  "usage": ".sfwyawn",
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
module.exports = __hm.plugin("anime/sfwyawn", __meta)
