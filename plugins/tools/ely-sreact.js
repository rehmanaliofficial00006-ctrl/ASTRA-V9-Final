// cr: Abdul MD — ported from Elysia Assistant V5 (tools/sreact.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sreact",
  "command": [
    "sreact",
    "stickerreact",
    "anotasi",
    "sannot"
  ],
  "category": "tools",
  "desc": "Tempelkan sticker sebagai anotasi di pesan yang di-reply",
  "usage": ".sreact (reply pesan + kirim sticker dengan caption ini)",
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
module.exports = __hm.plugin("tools/sreact", __meta)
