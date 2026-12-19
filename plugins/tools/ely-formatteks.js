// cr: Abdul MD — ported from Elysia Assistant V5 (tools/formatteks.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "formatteks",
  "command": [
    "formatteks",
    "caseconv"
  ],
  "category": "tools",
  "desc": "Ubah teks ke UPPERCASE, lowercase, Title Case, snake_case, dan kebab-case",
  "usage": ".formatteks <teks>",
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
module.exports = __hm.plugin("tools/formatteks", __meta)
