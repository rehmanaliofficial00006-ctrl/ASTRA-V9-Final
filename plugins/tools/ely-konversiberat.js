// cr: Abdul MD — ported from Elysia Assistant V5 (tools/konversiberat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "konversiberat",
  "command": [
    "konversiberat"
  ],
  "category": "tools",
  "desc": "Konversi satuan berat (ton, kg, g, mg, lb, oz)",
  "usage": ".konversiberat <angka> <satuan>",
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
module.exports = __hm.plugin("tools/konversiberat", __meta)
