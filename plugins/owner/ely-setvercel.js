// cr: Abdul MD — ported from Elysia Assistant V5 (vercel/setvercel.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "setvercel",
  "command": [
    "setvercel",
    "vercelset",
    "verceltoken"
  ],
  "category": "owner",
  "desc": "Simpan dan verifikasi Vercel API Token milikmu",
  "usage": ".setvercel <token>",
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
module.exports = __hm.plugin("vercel/setvercel", __meta)
