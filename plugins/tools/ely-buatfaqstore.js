// cr: Abdul MD — ported from Elysia Assistant V5 (store/buatfaqstore.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "buatfaqstore",
  "command": [
    "buatfaqstore"
  ],
  "category": "tools",
  "desc": "Template FAQ toko online siap pakai",
  "usage": ".buatfaqstore [nama_toko]",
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
module.exports = __hm.plugin("store/buatfaqstore", __meta)
