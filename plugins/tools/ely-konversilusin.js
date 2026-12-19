// cr: Abdul MD — ported from Elysia Assistant V5 (store/konversilusin.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "konversilusin",
  "command": [
    "konversilusin"
  ],
  "category": "tools",
  "desc": "Konversi satuan grosir (lusin, kodi, gros, rim) ke buah/pcs",
  "usage": ".konversilusin <jumlah> <lusin|kodi|gros|rim>",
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
module.exports = __hm.plugin("store/konversilusin", __meta)
