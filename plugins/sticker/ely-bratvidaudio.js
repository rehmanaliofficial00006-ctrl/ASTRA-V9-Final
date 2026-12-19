// cr: Abdul MD — ported from Elysia Assistant V5 (sticker/bratvidaudio.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bratvidaudio",
  "command": [
    "bratvidaudio",
    "bvidaudio",
    "bratvoice",
    "brataudio"
  ],
  "category": "sticker",
  "desc": "Membuat Brat Video animasi bersuara TTS (Stiker Video Bersuara / MP4)",
  "usage": ".bratvidaudio <teks> [--mp4]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 8,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("sticker/bratvidaudio", __meta)
