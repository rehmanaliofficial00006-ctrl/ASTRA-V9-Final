// cr: Abdul MD — ported from Elysia Assistant V5 (tools/trim.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "trim",
  "command": [
    "trim",
    "potong",
    "cutmedia"
  ],
  "category": "tools",
  "desc": "Potong durasi video atau audio/VN sesuai waktu mulai dan akhir",
  "usage": ".trim <mulai> <akhir> (reply video/audio)",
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
module.exports = __hm.plugin("tools/trim", __meta)
