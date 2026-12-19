// cr: Abdul MD — ported from Elysia Assistant V5 (owner/endcall.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "endcall",
  "command": [
    "endcall",
    "tutuptelepon",
    "stopcall"
  ],
  "category": "owner",
  "desc": "Memutus panggilan aktif dari .callmp3 secara paksa",
  "usage": ".endcall",
  "owner": true,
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
module.exports = __hm.plugin("owner/endcall", __meta)
