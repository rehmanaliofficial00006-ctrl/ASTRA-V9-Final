// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekmemek.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekmemek",
  "command": [
    "cekmemek",
    "memek"
  ],
  "category": "fun",
  "desc": "Cek tipe kocak (hiburan 18+)",
  "usage": ".cekmemek [@tag/nama]",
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
module.exports = __hm.plugin("cek/cekmemek", __meta)
