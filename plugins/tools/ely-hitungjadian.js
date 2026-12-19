// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hitungjadian.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitungjadian",
  "command": [
    "hitungjadian",
    "anniv"
  ],
  "category": "tools",
  "desc": "Hitung sudah berapa lama jadian / anniversary dari tanggal mulai",
  "usage": ".hitungjadian YYYY-MM-DD",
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
module.exports = __hm.plugin("tools/hitungjadian", __meta)
