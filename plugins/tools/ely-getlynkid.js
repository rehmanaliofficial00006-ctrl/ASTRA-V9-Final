// cr: Abdul MD — ported from Elysia Assistant V5 (tools/getlynkid.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "getlynkid",
  "command": [
    "getlynkid",
    "lynk",
    "lynkid"
  ],
  "category": "tools",
  "desc": "Mengambil semua link dari halaman Lynk.id",
  "usage": ".lynkid <url_lynkid>",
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
module.exports = __hm.plugin("tools/getlynkid", __meta)
