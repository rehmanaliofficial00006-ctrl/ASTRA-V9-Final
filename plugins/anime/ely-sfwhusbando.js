// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwhusbando.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwhusbando",
  "command": [
    "sfwhusbando"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori husbando",
  "usage": ".sfwhusbando",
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
module.exports = __hm.plugin("anime/sfwhusbando", __meta)
