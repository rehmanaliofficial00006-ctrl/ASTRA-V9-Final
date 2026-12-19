// cr: Abdul MD — ported from Elysia Assistant V5 (rich/gamesrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "gamesrich",
  "command": [
    "gamesrich"
  ],
  "category": "rich",
  "desc": "Arcade mini: Dino Runner, Tic Tac Toe, Doom, Flappy, Slot dalam satu kartu",
  "usage": ".gamesrich",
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
module.exports = __hm.plugin("rich/gamesrich", __meta)
