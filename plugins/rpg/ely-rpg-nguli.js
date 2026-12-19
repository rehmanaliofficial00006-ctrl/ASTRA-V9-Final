// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-nguli.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "nguli",
  "command": ["kuli", "kerja-kuli"],
  "category": "rpg",
  "desc": "Fitur RPG nguli",
  "usage": ".kuli",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/rpg-nguli", __meta)
