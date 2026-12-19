// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cekmeta.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekmeta",
  "command": ["cekmeta", "mediainfo"],
  "category": "tools",
  "desc": "Cek detail metadata media (resolusi, format, EXIF, durasi, ukuran file)",
  "usage": ".cekmeta (reply foto, video, audio, stiker, atau dokumen)",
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
module.exports = __hm.plugin("tools/cekmeta", __meta)
