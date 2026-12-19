// cr: Abdul MD — ported from Elysia Assistant V5 (vercel/vdeployments.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vdeployments",
  "command": [
    "vdeployments",
    "vstatus",
    "vercelstatus"
  ],
  "category": "owner",
  "desc": "Cek riwayat & status deployment terbaru dari proyek Vercel",
  "usage": ".vstatus [nama-proyek]",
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
module.exports = __hm.plugin("vercel/vdeployments", __meta)
