// cr: Abdul MD — ported from Elysia Assistant V5 (vercel/vdomain.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vdomain",
  "command": [
    "vdomain",
    "verceldomain"
  ],
  "category": "owner",
  "desc": "Lihat atau tambahkan custom domain pada proyek Vercel",
  "usage": ".vdomain <proyek> [domain-baru]",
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
module.exports = __hm.plugin("vercel/vdomain", __meta)
