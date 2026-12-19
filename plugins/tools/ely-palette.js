// cr: Abdul MD — ported from Elysia Assistant V5 (tools/palette.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "palette",
  "command": ["warnadominan", "colorpalette"],
  "category": "tools",
  "desc": "Ekstrak 6 warna dominan dari foto lengkap dengan kode HEX & kartu palet",
  "usage": ".warnadominan (reply/kirim foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 4,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/palette", __meta)
