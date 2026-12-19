// cr: Abdul MD — ported from Elysia Assistant V5 (rich/birdrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "birdrich",
  "command": [
    "birdrich"
  ],
  "category": "rich",
  "desc": "Flappy bird: tap layar buat terbang, hindari pipa",
  "usage": ".birdrich",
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
module.exports = __hm.plugin("rich/birdrich", __meta)
