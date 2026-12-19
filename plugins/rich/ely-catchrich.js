// cr: Abdul MD — ported from Elysia Assistant V5 (rich/catchrich.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "catchrich",
  "command": [
    "catchrich",
    "tangkapbintang"
  ],
  "category": "rich",
  "desc": "Tangkap bintang sakura yang jatuh & hindari meteor gelap!",
  "usage": ".catchrich",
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
module.exports = __hm.plugin("rich/catchrich", __meta)
