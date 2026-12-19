// cr: Abdul MD — ported from Elysia Assistant V5 (tools/aiositehd.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "aiositehd",
  "command": [
    "aiositehd",
    "aushd",
    "hdaiosite"
  ],
  "category": "tools",
  "desc": "Meningkatkan resolusi dan ketajaman foto atau video menjadi HD (AIOSITE)",
  "usage": ".aiositehd [2x|4x] [low|medium|high]",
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
module.exports = __hm.plugin("tools/aiositehd", __meta)
