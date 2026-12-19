// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwshinobu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwshinobu",
  "command": [
    "sfwshinobu"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori shinobu",
  "usage": ".sfwshinobu",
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
module.exports = __hm.plugin("anime/sfwshinobu", __meta)
