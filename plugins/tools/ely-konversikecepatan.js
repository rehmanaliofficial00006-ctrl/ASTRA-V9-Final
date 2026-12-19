// cr: Abdul MD — ported from Elysia Assistant V5 (tools/konversikecepatan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "konversikecepatan",
  "command": [
    "konversikecepatan"
  ],
  "category": "tools",
  "desc": "Konversi kecepatan (kmh, ms, mph, knot)",
  "usage": ".konversikecepatan <angka> <kmh|ms|mph|knot>",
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
module.exports = __hm.plugin("tools/konversikecepatan", __meta)
