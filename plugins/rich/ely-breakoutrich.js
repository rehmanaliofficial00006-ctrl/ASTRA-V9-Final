// cr: Abdul MD — ported from Elysia Assistant V5 (rich/breakoutrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "breakoutrich",
  "command": [
    "breakoutrich"
  ],
  "category": "rich",
  "desc": "Breakout: pecahkan bata, 3 nyawa, level makin sulit",
  "usage": ".breakoutrich",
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
module.exports = __hm.plugin("rich/breakoutrich", __meta)
