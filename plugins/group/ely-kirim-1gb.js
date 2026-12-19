// cr: Abdul MD — ported from Elysia Assistant V5 (group/kirim-1gb.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kirim",
  "command": [
    "kirim"
  ],
  "category": "group",
  "desc": "Mengirim PDF 1 GB dengan 1000 halaman ke grup",
  "usage": ".kirim",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": true,
  "botAdmin": false,
  "cooldown": 60,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("group/kirim-1gb", __meta)
