// cr: Abdul MD — ported from Elysia Assistant V5 (group/htpremium.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "htpremium",
  "command": [
    "htpremium",
    "hidetagpremium",
    "htprem"
  ],
  "category": "group",
  "desc": "Hidetag dengan support reply pesan (teks/media)",
  "usage": ".htprem [pesan] atau reply pesan",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 30,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("group/htpremium", __meta)
