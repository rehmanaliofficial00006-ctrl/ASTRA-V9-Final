// cr: Abdul MD — ported from Elysia Assistant V5 (store/hitungreseller.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitungreseller",
  "command": [
    "hitungreseller"
  ],
  "category": "tools",
  "desc": "Rekomendasi harga Dropship, Reseller, dan Ecer dari harga modal",
  "usage": ".hitungreseller <modal>",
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
module.exports = __hm.plugin("store/hitungreseller", __meta)
