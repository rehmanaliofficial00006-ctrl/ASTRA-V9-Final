// cr: Abdul MD — ported from Elysia Assistant V5 (rich/ttcrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ttcrich",
  "command": [
    "ttcrich"
  ],
  "category": "rich",
  "desc": "Tic-tac-toe interaktif langsung di kartu chat",
  "usage": ".ttcrich",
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
module.exports = __hm.plugin("rich/ttcrich", __meta)
