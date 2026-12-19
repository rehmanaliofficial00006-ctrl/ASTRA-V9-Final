// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/chmodcalc.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "chmodcalc",
  "command": [
    "chmodcalc"
  ],
  "category": "tools",
  "desc": "Cek arti permission Linux CHMOD (755, 644, dll)",
  "usage": ".chmodcalc <input>",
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
module.exports = __hm.plugin("devtools/chmodcalc", __meta)
