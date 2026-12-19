// cr: Abdul MD — ported from Elysia Assistant V5 (tools/capitalratio.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "capitalratio",
  "command": [
    "capitalratio",
    "ratiokap"
  ],
  "category": "tools",
  "desc": "Rasio huruf kapital vs kecil",
  "usage": ".capitalratio <teks>",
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
module.exports = __hm.plugin("tools/capitalratio", __meta)
