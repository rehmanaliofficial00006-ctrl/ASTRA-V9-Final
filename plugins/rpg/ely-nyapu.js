// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/nyapu.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "nyapu",
  "command": [
    "nyapu"
  ],
  "category": "rpg",
  "desc": "Nyapu jalan, siapa tau nemu barang jatuh!",
  "usage": ".nyapu",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 120,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/nyapu", __meta)
