// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/hmac256.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hmac256",
  "command": [
    "hmac256"
  ],
  "category": "tools",
  "desc": "Buat HMAC-SHA256 (format: secret|teks)",
  "usage": ".hmac256 <input>",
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
module.exports = __hm.plugin("devtools/hmac256", __meta)
