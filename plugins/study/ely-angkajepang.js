// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/angkajepang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "angkajepang",
  "command": [
    "angkajepang"
  ],
  "category": "study",
  "desc": "Angka 1–10 dalam Bahasa Jepang",
  "usage": ".angkajepang",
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
module.exports = __hm.plugin("edukasi/angkajepang", __meta)
