// cr: Abdul MD — ported from Elysia Assistant V5 (rich/mafiarich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mafiarich",
  "command": [
    "mafiarich"
  ],
  "category": "rich",
  "desc": "Mafia lawan bot: 7 pemain, malam & siang, detektif, dokter, voting",
  "usage": ".mafiarich",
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
module.exports = __hm.plugin("rich/mafiarich", __meta)
