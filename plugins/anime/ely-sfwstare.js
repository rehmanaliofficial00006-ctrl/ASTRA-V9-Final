// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwstare.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwstare",
  "command": [
    "sfwstare"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori stare",
  "usage": ".sfwstare",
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
module.exports = __hm.plugin("anime/sfwstare", __meta)
