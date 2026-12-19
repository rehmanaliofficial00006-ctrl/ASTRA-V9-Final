// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/sinonim.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sinonim",
  "command": [
    "sinonim"
  ],
  "category": "study",
  "desc": "Contoh pasangan Sinonim (persamaan kata)",
  "usage": ".sinonim",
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
module.exports = __hm.plugin("edukasi/sinonim", __meta)
