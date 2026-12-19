// cr: Abdul MD — ported from Elysia Assistant V5 (premium/viuprem.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "viuprem",
  "command": [
    "viuprem",
    "viu"
  ],
  "category": "premium",
  "desc": "Generate akun VIU Premium gratis berdasarkan Device ID",
  "usage": ".viuprem [device_id]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": true,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("premium/viuprem", __meta)
