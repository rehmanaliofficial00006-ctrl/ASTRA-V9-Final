// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/kosakatakr.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kosakatakr",
  "command": [
    "kosakatakr"
  ],
  "category": "study",
  "desc": "Kosakata bahasa Korea sehari-hari",
  "usage": ".kosakatakr",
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
module.exports = __hm.plugin("edukasi/kosakatakr", __meta)
