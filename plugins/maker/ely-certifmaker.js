// cr: Abdul MD — ported from Elysia Assistant V5 (maker/certifmaker.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "certifmaker",
  "command": [
    "certifmaker"
  ],
  "category": "maker",
  "desc": "Buat sertifikat keren instan",
  "usage": ".certifmaker <teks> | [subteks]",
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
module.exports = __hm.plugin("maker/certifmaker", __meta)
