// cr: Abdul MD — ported from Elysia Assistant V5 (anime/ehentai.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ehentai",
  "command": [
    "ehentai"
  ],
  "category": "anime",
  "desc": "Command ehentai",
  "usage": "<query | url> [-n jumlah]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("anime/ehentai", __meta)
