// cr: Abdul MD — ported from Elysia Assistant V5 (rich/pongrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pongrich",
  "command": [
    "pongrich",
    "pingpongrich"
  ],
  "category": "rich",
  "desc": "Duel ping-pong kristal lawan AI (pertama mencapai 7 poin menang)",
  "usage": ".pongrich",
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
module.exports = __hm.plugin("rich/pongrich", __meta)
