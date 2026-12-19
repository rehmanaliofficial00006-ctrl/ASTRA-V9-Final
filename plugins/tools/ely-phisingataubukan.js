// cr: Abdul MD — ported from Elysia Assistant V5 (tools/phisingataubukan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "phisingataubukan",
  "command": [
    "phisingataubukan",
    "cekphising",
    "checkphishing",
    "webphishing"
  ],
  "category": "tools",
  "desc": "Cek apakah sebuah link URL merupakan web phising/berbahaya atau aman.",
  "usage": ".phisingataubukan <url>",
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
module.exports = __hm.plugin("tools/phisingataubukan", __meta)
