// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwlaugh.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwlaugh",
  "command": [
    "sfwlaugh"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori laugh",
  "usage": ".sfwlaugh",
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
module.exports = __hm.plugin("anime/sfwlaugh", __meta)
