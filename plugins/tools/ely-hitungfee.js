// cr: Abdul MD — ported from Elysia Assistant V5 (store/hitungfee.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitungfee",
  "command": [
    "hitungfee"
  ],
  "category": "tools",
  "desc": "Hitung potongan fee admin marketplace/QRIS dan harga jual agar terima bersih",
  "usage": ".hitungfee <harga> <fee%>",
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
module.exports = __hm.plugin("store/hitungfee", __meta)
