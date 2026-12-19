// cr: Abdul MD — ported from Elysia Assistant V5 (rich/minesrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "minesrich",
  "command": [
    "minesrich"
  ],
  "category": "rich",
  "desc": "Minesweeper 3 level, mode bendera, timer & rekor",
  "usage": ".minesrich",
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
module.exports = __hm.plugin("rich/minesrich", __meta)
