// cr: Abdul MD — ported from Elysia Assistant V5 (maker/cybercard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cybercard",
  "command": [
    "cybercard"
  ],
  "category": "maker",
  "desc": "Kartu teks gaya Cyberpunk Neon Cyan",
  "usage": ".cybercard <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/cybercard", __meta)
