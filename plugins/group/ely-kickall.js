// cr: Abdul MD — ported from Elysia Assistant V5 (group/kickall.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "shindaratensei",
  "command": [
    "shindaratensei"
  ],
  "category": "group",
  "desc": "Keluarkan semua member biasa; admin dan bot tetap aman",
  "usage": ".shindaratensei",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": true,
  "cooldown": 0,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("group/kickall", __meta)
