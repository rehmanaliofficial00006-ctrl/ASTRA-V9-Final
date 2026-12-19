// cr: Abdul MD — ported from Elysia Assistant V5 (maker/ketagihan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ketagihan",
  "command": [
    "ketagihan",
    "memeketagihan",
    "kokbisa"
  ],
  "category": "maker",
  "desc": "Buat meme thumbnail YouTube Kok Bisa? versi Ketagihan (100% lokal)",
  "usage": ".ketagihan <judul>|<deskripsi>",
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
module.exports = __hm.plugin("maker/ketagihan", __meta)
