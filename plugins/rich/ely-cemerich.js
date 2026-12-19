// cr: Abdul MD — ported from Elysia Assistant V5 (rich/cemerich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cemerich",
  "command": [
    "cemerich"
  ],
  "category": "rich",
  "desc": "Ceme lawan bandar bot, kartu mati bayar 2x",
  "usage": ".cemerich",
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
module.exports = __hm.plugin("rich/cemerich", __meta)
