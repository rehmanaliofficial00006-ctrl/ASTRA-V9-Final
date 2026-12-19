// cr: Abdul MD — ported from Elysia Assistant V5 (rich/billiardrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "billiardrich",
  "command": [
    "billiardrich",
    "billiard",
    "poolrich"
  ],
  "category": "rich",
  "desc": "Main biliar 8-ball dengan bidikan sentuh, tongkat cue, dan tombol presisi",
  "usage": ".billiardrich",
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
module.exports = __hm.plugin("rich/billiardrich", __meta)
