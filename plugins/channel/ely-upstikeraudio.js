// cr: Abdul MD — ported from Elysia Assistant V5 (channel/upstikeraudio.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "upstikeraudio",
  "command": [
    "upstikeraudio",
    "upchsaudio",
    "upsaudio",
    "upstickeraudio"
  ],
  "category": "channel",
  "desc": "Upload Sticker / Audio Sticker ke WhatsApp Channel (reply Sticker atau Audio Sticker langsung kirim tanpa batas, atau reply/kirim video maks",
  "usage": ".upchsaudio [id_channel@newsletter] (reply audio sticker / video)",
  "owner": true,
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
module.exports = __hm.plugin("channel/upstikeraudio", __meta)
