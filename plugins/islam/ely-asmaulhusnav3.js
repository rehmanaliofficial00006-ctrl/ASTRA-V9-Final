// cr: Abdul MD — ported from Elysia Assistant V5 (islami/asmaulhusnav3.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "asmaulhusnav3",
  "command": [
    "asmaulhusnav3"
  ],
  "category": "islam",
  "desc": "Menampilkan Asmaul Husna pilihan beserta artinya",
  "usage": ".asmaulhusna",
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
module.exports = __hm.plugin("islami/asmaulhusnav3", __meta)
