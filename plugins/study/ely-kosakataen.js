// cr: Abdul MD — ported from Elysia Assistant V5 (edukasi/kosakataen.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kosakataen",
  "command": [
    "kosakataen"
  ],
  "category": "study",
  "desc": "Kosakata bahasa Inggris sehari-hari",
  "usage": ".kosakataen",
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
module.exports = __hm.plugin("edukasi/kosakataen", __meta)
