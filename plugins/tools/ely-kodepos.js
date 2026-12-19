// cr: Abdul MD — ported from Elysia Assistant V5 (tools/kodepos.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kodepos",
  "command": [
    "kodepos"
  ],
  "category": "tools",
  "desc": "kodepos <wilayah>",
  "usage": ".kodepos <wilayah>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/kodepos", __meta)
