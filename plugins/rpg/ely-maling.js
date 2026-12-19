// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/maling.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "maling",
  "command": [
    "maling"
  ],
  "category": "rpg",
  "desc": "Mencopet orang di pasar (lebih berisiko dari crime)",
  "usage": ".maling",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 180,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/maling", __meta)
