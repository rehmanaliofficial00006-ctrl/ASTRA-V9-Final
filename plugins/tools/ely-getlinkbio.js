// cr: Abdul MD — ported from Elysia Assistant V5 (tools/getlinkbio.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "getlinkbio",
  "command": ["getlinkbio","linkbio"],
  "category": "tools",
  "desc": "Mengambil semua link dari halaman Linkbio.co",
  "usage": ".linkbio <url_linkbio>",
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
module.exports = __hm.plugin("tools/getlinkbio", __meta)
