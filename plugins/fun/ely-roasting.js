// cr: Abdul MD — ported from Elysia Assistant V5 (fun/roasting.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "roasting",
  "command": [
    "roasting"
  ],
  "category": "fun",
  "desc": "Roasting ringan bercanda buat teman",
  "usage": ".roasting [nama]",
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
module.exports = __hm.plugin("fun/roasting", __meta)
