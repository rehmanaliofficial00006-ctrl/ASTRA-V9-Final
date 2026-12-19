// cr: Abdul MD — ported from Elysia Assistant V5 (rich/colorrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "colorrich",
  "command": ["colorrich"],
  "category": "rich",
  "desc": "Tes refleks otak: pilih WARNA TINTA teksnya, bukan tulisan katanya!",
  "usage": ".colorrich",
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
module.exports = __hm.plugin("rich/colorrich", __meta)
