// cr: Abdul MD — ported from Elysia Assistant V5 (vercel/vinfo.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "vinfo",
  "command": ["vercelinfo", "vercelme"],
  "category": "owner",
  "desc": "Cek informasi akun Vercel yang terhubung",
  "usage": ".vercelinfo",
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
module.exports = __hm.plugin("vercel/vinfo", __meta)
