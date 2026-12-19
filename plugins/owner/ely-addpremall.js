// cr: Abdul MD — ported from Elysia Assistant V5 (owner/addpremall.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "addpremall",
  "command": [
    "addpremall",
    "addpremiumall",
    "setpremall"
  ],
  "category": "owner",
  "desc": "Menambahkan semua member grup ke premium",
  "usage": ".addprem all",
  "owner": true,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("owner/addpremall", __meta)
