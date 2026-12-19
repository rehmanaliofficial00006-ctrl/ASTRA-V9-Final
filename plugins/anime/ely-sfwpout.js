// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwpout.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwpout",
  "command": [
    "sfwpout"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori pout",
  "usage": ".sfwpout",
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
module.exports = __hm.plugin("anime/sfwpout", __meta)
