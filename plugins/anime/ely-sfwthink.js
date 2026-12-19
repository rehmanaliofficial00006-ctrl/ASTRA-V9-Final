// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwthink.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwthink",
  "command": [
    "sfwthink"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori think",
  "usage": ".sfwthink",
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
module.exports = __hm.plugin("anime/sfwthink", __meta)
