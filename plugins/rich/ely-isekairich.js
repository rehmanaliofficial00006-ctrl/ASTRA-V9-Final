// cr: Abdul MD — ported from Elysia Assistant V5 (rich/isekairich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "isekairich",
  "command": [
    "isekairich"
  ],
  "category": "rich",
  "desc": "RPG isekai ala anime: tombol arah, kota, guild, toko, penginapan, hutan, gua, dan bos Naga Api (progres tersimpan)",
  "usage": ".isekairich",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rich/isekairich", __meta)
