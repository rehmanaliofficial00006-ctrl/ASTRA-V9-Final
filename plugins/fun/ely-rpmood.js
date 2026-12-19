// cr: Abdul MD — ported from Elysia Assistant V5 (roleplay/rpmood.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rpmood",
  "command": [
    "rpmood",
    "setmood"
  ],
  "category": "fun",
  "desc": "Atur status mood Roleplay di kartu profilmu",
  "usage": ".rpmood <teks mood>",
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
module.exports = __hm.plugin("roleplay/rpmood", __meta)
