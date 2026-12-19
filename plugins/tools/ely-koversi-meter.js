// cr: Abdul MD — ported from Elysia Assistant V5 (tools/koversi-meter.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "koversi-meter",
  "command": [
    "koversi-meter",
    "mtoft"
  ],
  "category": "tools",
  "desc": "Konversi meter ke kaki",
  "usage": ".koversi-meter 10",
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
module.exports = __hm.plugin("tools/koversi-meter", __meta)
