// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/ibukotadunia.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ibukotadunia",
  "command": [
    "ibukotadunia"
  ],
  "category": "study",
  "desc": "Daftar ibu kota negara populer",
  "usage": ".ibukotadunia",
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
module.exports = __hm.plugin("edukasi/ibukotadunia", __meta)
