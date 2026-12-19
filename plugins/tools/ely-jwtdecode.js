// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/jwtdecode.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "jwtdecode",
  "command": [
    "jwtdecode"
  ],
  "category": "tools",
  "desc": "Decode payload token JWT",
  "usage": ".jwtdecode <input>",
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
module.exports = __hm.plugin("devtools/jwtdecode", __meta)
