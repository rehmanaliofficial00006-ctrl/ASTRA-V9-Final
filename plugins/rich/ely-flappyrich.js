// cr: Abdul MD — ported from Elysia Assistant V5 (rich/flappyrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "flappyrich",
  "command": [
    "flappyrich"
  ],
  "category": "rich",
  "desc": "Flappy Bird: tap untuk lompat, skor terbaik tersimpan",
  "usage": ".flappyrich",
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
module.exports = __hm.plugin("rich/flappyrich", __meta)
