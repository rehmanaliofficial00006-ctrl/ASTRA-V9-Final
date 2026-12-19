// cr: Abdul MD — ported from Elysia Assistant V5 (rich/mbimrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mbimrich",
  "command": [
    "mbimrich"
  ],
  "category": "rich",
  "desc": "Kebut-kebutan hindari mobil di jalan tol",
  "usage": ".mbimrich",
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
module.exports = __hm.plugin("rich/mbimrich", __meta)
