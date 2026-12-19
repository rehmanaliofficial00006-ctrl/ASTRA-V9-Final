// cr: Abdul MD — ported from Elysia Assistant V5 (rich/snakerich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "snakerich",
  "command": [
    "snakerich",
    "ularkristal"
  ],
  "category": "rich",
  "desc": "Game ular neon khas Abdul MD dengan kontrol swipe/D-pad & rekor skor",
  "usage": ".snakerich",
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
module.exports = __hm.plugin("rich/snakerich", __meta)
