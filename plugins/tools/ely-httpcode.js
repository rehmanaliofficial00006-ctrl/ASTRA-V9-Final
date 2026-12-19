// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/httpcode.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "httpcode",
  "command": [
    "httpcode"
  ],
  "category": "tools",
  "desc": "Cek arti kode status HTTP (200, 404, 500, dll)",
  "usage": ".httpcode <input>",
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
module.exports = __hm.plugin("devtools/httpcode", __meta)
