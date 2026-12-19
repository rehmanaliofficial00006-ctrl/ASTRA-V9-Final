// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekberat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekberat",
  "command": [
    "cekberat",
    "berat",
    "weight"
  ],
  "category": "fun",
  "desc": "Timbangan ghaib cek berat badan kocak",
  "usage": ".cekberat [@tag/nama]",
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
module.exports = __hm.plugin("cek/cekberat", __meta)
