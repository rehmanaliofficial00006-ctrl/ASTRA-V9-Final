// cr: Abdul MD — ported from Elysia Assistant V5 (menfess/ungkapmenfess.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ungkapmenfess",
  "command": [
    "ungkapmenfess",
    "reveal"
  ],
  "category": "fun",
  "desc": "Pengirim membuka identitasnya ke penerima (pilihan sendiri)",
  "usage": ".ungkapmenfess ID ya",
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
module.exports = __hm.plugin("menfess/ungkapmenfess", __meta)
