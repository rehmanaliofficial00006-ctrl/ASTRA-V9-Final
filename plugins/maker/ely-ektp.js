// cr: Abdul MD — ported from Elysia Assistant V5 (maker/ektp.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ektp",
  "command": [
    "ektp",
    "ktp"
  ],
  "category": "maker",
  "desc": "Bikin gambar e-KTP palsu",
  "usage": ".ektp <nik>|<nama>|<tanggalLahir> (reply/kirim foto)",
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
module.exports = __hm.plugin("maker/ektp", __meta)
