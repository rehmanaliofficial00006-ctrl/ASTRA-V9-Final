// cr: Abdul MD — ported from Elysia Assistant V5 (fun/kapan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kapan",
  "command": [
    "kapan",
    "when"
  ],
  "category": "fun",
  "desc": "Tanya bot kapan sesuatu",
  "usage": ".kapan <pertanyaan>",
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
module.exports = __hm.plugin("fun/kapan", __meta)
