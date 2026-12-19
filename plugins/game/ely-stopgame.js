// cr: Abdul MD — ported from Elysia Assistant V5 (game/stopgame.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "stopgame",
  "command": [
    "stopgame",
    "gamenyerah",
    "endgame"
  ],
  "category": "game",
  "desc": "Menghentikan sesi game yang sedang berjalan di chat ini",
  "usage": ".stopgame",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("game/stopgame", __meta)
