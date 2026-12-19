// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwsmug.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwsmug",
  "command": [
    "sfwsmug"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori smug",
  "usage": ".sfwsmug",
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
module.exports = __hm.plugin("anime/sfwsmug", __meta)
