// cr: Abdul MD — ported from Elysia Assistant V5 (stalker/ytstalk.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ytstalk",
  "command": [
    "ytstalk",
    "stalkyt",
    "youtubestalk"
  ],
  "category": "stalker",
  "desc": "Cek informasi channel YouTube berdasarkan nama atau handle",
  "usage": ".ytstalk <nama channel>",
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
module.exports = __hm.plugin("stalker/ytstalk", __meta)
