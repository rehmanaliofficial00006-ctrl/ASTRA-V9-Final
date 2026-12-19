// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/golongandarah.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "golongandarah",
  "command": [
    "golongandarah"
  ],
  "category": "study",
  "desc": "Info kecocokan donor golongan darah",
  "usage": ".golongandarah",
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
module.exports = __hm.plugin("edukasi/golongandarah", __meta)
