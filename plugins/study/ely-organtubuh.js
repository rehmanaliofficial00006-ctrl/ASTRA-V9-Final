// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/organtubuh.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "organtubuh",
  "command": [
    "organtubuh"
  ],
  "category": "study",
  "desc": "Fungsi organ vital tubuh manusia",
  "usage": ".organtubuh",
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
module.exports = __hm.plugin("edukasi/organtubuh", __meta)
