// cr: Abdul MD — ported from Elysia Assistant V5 (user/ranklist.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ranklist",
  "command": [
    "ranklist",
    "daftarrank",
    "tierlevel",
    "listrank",
    "infopangkat"
  ],
  "category": "profil",
  "desc": "Melihat daftar lengkap 21 pangkat Astral beserta syarat level dan bonusnya",
  "usage": ".ranklist",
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
module.exports = __hm.plugin("user/ranklist", __meta)
