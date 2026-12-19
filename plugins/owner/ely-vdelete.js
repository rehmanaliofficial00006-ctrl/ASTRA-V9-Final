// cr: Abdul MD — ported from Elysia Assistant V5 (vercel/vdelete.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vdelete",
  "command": [
    "vdelete",
    "verceldelete",
    "vdel"
  ],
  "category": "owner",
  "desc": "Hapus proyek dari akun Vercel kamu",
  "usage": ".vdelete <nama-proyek>",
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
module.exports = __hm.plugin("vercel/vdelete", __meta)
