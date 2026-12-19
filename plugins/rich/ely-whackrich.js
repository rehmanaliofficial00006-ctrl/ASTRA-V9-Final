// cr: Abdul MD — ported from Elysia Assistant V5 (rich/whackrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "whackrich",
  "command": [
    "whackrich",
    "pukulslime"
  ],
  "category": "rich",
  "desc": "Ketuk slime kristal secepat mungkin selama 30 detik, hindari bom!",
  "usage": ".whackrich",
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
module.exports = __hm.plugin("rich/whackrich", __meta)
