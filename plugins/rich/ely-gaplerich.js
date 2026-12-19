// cr: Abdul MD — ported from Elysia Assistant V5 (rich/gaplerich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "gaplerich",
  "command": [
    "gaplerich"
  ],
  "category": "rich",
  "desc": "Gaple lawan bot: domino 28 kartu, tarik kartu, kartu mati, skor per ronde",
  "usage": ".gaplerich",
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
module.exports = __hm.plugin("rich/gaplerich", __meta)
