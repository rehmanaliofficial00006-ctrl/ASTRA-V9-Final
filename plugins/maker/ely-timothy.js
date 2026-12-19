// cr: Abdul MD — ported from Elysia Assistant V5 (canvas/timothy.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "timothy",
  "command": [
    "timothy",
    "katatimothy",
    "timothyquote"
  ],
  "category": "maker",
  "desc": "Membuat poster quote motivasi ala Timothy Ronald (Judul | Deskripsi)",
  "usage": ".timothy <judul>|<deskripsi>",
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
module.exports = __hm.plugin("canvas/timothy", __meta)
