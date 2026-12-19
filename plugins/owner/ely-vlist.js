// cr: Abdul MD — ported from Elysia Assistant V5 (vercel/vlist.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vlist",
  "command": [
    "vlist",
    "vercellist",
    "vprojects"
  ],
  "category": "owner",
  "desc": "Tampilkan daftar semua proyek website di akun Vercel kamu",
  "usage": ".vlist",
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
module.exports = __hm.plugin("vercel/vlist", __meta)
