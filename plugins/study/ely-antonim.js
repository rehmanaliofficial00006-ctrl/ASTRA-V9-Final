// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/antonim.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "antonim",
  "command": [
    "antonim"
  ],
  "category": "study",
  "desc": "Contoh pasangan Antonim (lawan kata)",
  "usage": ".antonim",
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
module.exports = __hm.plugin("edukasi/antonim", __meta)
