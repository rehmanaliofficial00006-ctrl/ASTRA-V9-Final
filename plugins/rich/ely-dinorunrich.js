// cr: Abdul MD — ported from Elysia Assistant V5 (rich/dinorunrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "dinorunrich",
  "command": [
    "dinorunrich"
  ],
  "category": "rich",
  "desc": "Dino Run: lompati kaktus dan burung, makin lama makin cepat",
  "usage": ".dinorunrich",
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
module.exports = __hm.plugin("rich/dinorunrich", __meta)
