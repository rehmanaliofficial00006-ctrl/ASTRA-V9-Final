// cr: Abdul MD — ported from Elysia Assistant V5 (maker/fakecallios.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fakecallios",
  "command": [
    "fakecallios",
    "fcallios",
    "fakecalliphone"
  ],
  "category": "maker",
  "desc": "Membuat gambar fake call iPhone / iOS",
  "usage": ".fakecallios Nama | Durasi",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 8,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("maker/fakecallios", __meta)
