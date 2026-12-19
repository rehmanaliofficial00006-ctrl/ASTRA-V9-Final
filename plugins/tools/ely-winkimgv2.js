// cr: Abdul MD — ported from Elysia Assistant V5 (tools/winkimgv2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "winkimgv2",
  "command": [
    "winkimgv2",
    "winkimage",
    "hdimage",
    "enhancemap",
    "winkv2"
  ],
  "category": "tools",
  "desc": "Tingkatkan kualitas foto atau gambar buram jadi HD pakai Wink AI API, sayang~",
  "usage": ".winkimg (reply/kirim foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 60,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/winkimgv2", __meta)
