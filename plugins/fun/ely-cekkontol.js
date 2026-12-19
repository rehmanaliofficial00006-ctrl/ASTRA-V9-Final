// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekkontol.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekkontol",
  "command": [
    "cekkontol",
    "kontol"
  ],
  "category": "fun",
  "desc": "Cek ukuran kocak (hiburan 18+)",
  "usage": ".cekkontol [@tag/nama]",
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
module.exports = __hm.plugin("cek/cekkontol", __meta)
