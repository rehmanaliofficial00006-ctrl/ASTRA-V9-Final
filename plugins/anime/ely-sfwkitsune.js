// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwkitsune.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwkitsune",
  "command": [
    "sfwkitsune"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori kitsune",
  "usage": ".sfwkitsune",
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
module.exports = __hm.plugin("anime/sfwkitsune", __meta)
