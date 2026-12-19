// cr: Abdul MD — ported from Elysia Assistant V5 (tools/seedvr.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "seedvr",
  "command": [
    "seedvr",
    "hdin",
    "seedvr2",
    "upscale2"
  ],
  "category": "tools",
  "desc": "Memperjelas & meningkatkan resolusi foto (2x / 4x) menggunakan SeedVR2-7b",
  "usage": ".seedvr [2x|4x] (kirim atau reply foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/seedvr", __meta)
