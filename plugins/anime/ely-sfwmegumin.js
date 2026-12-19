// cr: Abdul MD — ported from Elysia Assistant V5 (anime/sfwmegumin.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sfwmegumin",
  "command": [
    "sfwmegumin"
  ],
  "category": "anime",
  "desc": "Ambil gambar/GIF anime SFW kategori megumin",
  "usage": ".sfwmegumin",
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
module.exports = __hm.plugin("anime/sfwmegumin", __meta)
