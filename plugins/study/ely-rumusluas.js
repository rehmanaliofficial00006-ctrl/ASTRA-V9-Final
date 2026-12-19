// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/rumusluas.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "rumusluas",
  "command": [
    "rumusluas"
  ],
  "category": "study",
  "desc": "Rumus luas bangun datar",
  "usage": ".rumusluas",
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
module.exports = __hm.plugin("edukasi/rumusluas", __meta)
