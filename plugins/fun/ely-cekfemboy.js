// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekfemboy.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekfemboy",
  "command": [
    "cekfemboy",
    "femboy"
  ],
  "category": "fun",
  "desc": "Cek seberapa femboy kamu (dengan animasi GIF)",
  "usage": ".cekfemboy [nama/@user]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("cek/cekfemboy", __meta)
