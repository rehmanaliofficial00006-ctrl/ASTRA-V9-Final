// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekiq.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekiq",
  "command": [
    "cekiq",
    "iq"
  ],
  "category": "fun",
  "desc": "Cek skor IQ & kapasitas RAM otak (hiburan)",
  "usage": ".cekiq [@tag/nama]",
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
module.exports = __hm.plugin("cek/cekiq", __meta)
