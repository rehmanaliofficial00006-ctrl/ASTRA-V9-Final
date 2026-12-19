// cr: Abdul MD — ported from Elysia Assistant V5 (anime/kusonime.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kusonime",
  "command": [
    "kusonime"
  ],
  "category": "anime",
  "desc": "Cari anime dari kusonime.com (batch download)",
  "usage": ".kusonime <search|latest|genre>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 8,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("anime/kusonime", __meta)
