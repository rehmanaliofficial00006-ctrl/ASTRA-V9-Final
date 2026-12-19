// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-bank.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bank-utama",
  "command": [
    "bank-utama",
    "rpgbank",
    "bankrpg"
  ],
  "category": "rpg",
  "desc": "Cek saldo Bank RPG Utama (Money, Bank, ATM)",
  "usage": ".bank-utama",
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
module.exports = __hm.plugin("rpg/rpg-bank", __meta)
