// cr: Abdul MD — ported from Elysia Assistant V5 (fun/randommakanan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "randommakanan",
  "command": [
    "randommakanan"
  ],
  "category": "fun",
  "desc": "Bingung makan apa? Pilih acak!",
  "usage": ".randommakanan [nama]",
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
module.exports = __hm.plugin("fun/randommakanan", __meta)
