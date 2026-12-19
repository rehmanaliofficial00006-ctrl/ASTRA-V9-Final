// cr: Abdul MD — ported from Elysia Assistant V5 (tools/xtools.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "xtools",
  "command": [
    "xtools",
    "xavrelstools",
    "xavrelstool"
  ],
  "category": "tools",
  "desc": "6 tools gratis dari xavrels-multitools: cecan random, video brat, fake chat iPhone (IQC), blur, boom, cari preset Free Fire dari TikTok",
  "usage": "/xtools cecan|brat|iqc|blur|boom|fpreset <argumen>",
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
module.exports = __hm.plugin("tools/xtools", __meta)
