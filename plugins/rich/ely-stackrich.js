// cr: Abdul MD — ported from Elysia Assistant V5 (rich/stackrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stackrich",
  "command": [
    "stackrich",
    "towerstack",
    "stackgame"
  ],
  "category": "rich",
  "desc": "Susun balok neon setinggi mungkin dengan timing presisi",
  "usage": ".stackrich",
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
module.exports = __hm.plugin("rich/stackrich", __meta)
