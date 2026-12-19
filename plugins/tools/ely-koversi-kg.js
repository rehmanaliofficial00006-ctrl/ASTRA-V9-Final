// cr: Abdul MD — ported from Elysia Assistant V5 (tools/koversi-kg.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "koversi-kg",
  "command": [
    "koversi-kg",
    "kgtopound"
  ],
  "category": "tools",
  "desc": "Konversi kg ke pon",
  "usage": ".koversi-kg 10",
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
module.exports = __hm.plugin("tools/koversi-kg", __meta)
