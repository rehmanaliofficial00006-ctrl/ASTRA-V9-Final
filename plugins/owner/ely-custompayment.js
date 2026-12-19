// cr: Abdul MD — ported from Elysia Assistant V5 (owner/custompayment.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "custompayment",
  "command": [
    "custompayment",
    "setpayment",
    "setpaytext"
  ],
  "category": "owner",
  "desc": "Atur teks custom untuk .payment dengan placeholder",
  "usage": ".custompayment <teks> / .custompayment reset",
  "owner": true,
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
module.exports = __hm.plugin("owner/custompayment", __meta)
