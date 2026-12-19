// cr: Abdul MD — ported from Elysia Assistant V5 (owner/ganti-namadev.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ganti-namadev",
  "command": [
    "ganti-namadev",
    "setnamadev",
    "setnamedev",
    "gantideveloper"
  ],
  "category": "owner",
  "desc": "Ganti nama developer di config.js",
  "usage": ".ganti-namadev <nama baru>",
  "owner": true,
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
module.exports = __hm.plugin("owner/ganti-namadev", __meta)
